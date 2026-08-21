import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hello, world!" });
}

const analysisSchema = {
  type: "object",
  additionalProperties: false,
  required: [
    "healthScore",
    "riskLevel",
    "survivalProbability",
    "detectedDefects",
    "infrastructureType",
    "estimatedAge",
    "materialComposition",
    "aiRecommendation",
    "analysisConfidence",
  ],
  properties: {
    healthScore: { type: "integer", minimum: 0, maximum: 100 },
    riskLevel: { type: "string", enum: ["Critical", "High", "Medium", "Low"] },
    survivalProbability: {
      type: "array",
      minItems: 4,
      maxItems: 4,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["label", "probability"],
        properties: {
          label: {
            type: "string",
            enum: ["30 Days", "90 Days", "1 Year", "5 Years"],
          },
          probability: { type: "integer", minimum: 0, maximum: 100 },
        },
      },
    },
    detectedDefects: {
      type: "array",
      minItems: 1,
      maxItems: 8,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["type", "severity", "confidence", "description"],
        properties: {
          type: { type: "string" },
          severity: { type: "string", enum: ["critical", "warning", "info"] },
          confidence: { type: "integer", minimum: 0, maximum: 100 },
          description: { type: "string" },
        },
      },
    },
    infrastructureType: { type: "string" },
    estimatedAge: { type: "string" },
    materialComposition: { type: "array", items: { type: "string" } },
    aiRecommendation: { type: "string" },
    analysisConfidence: { type: "integer", minimum: 0, maximum: 100 },
  },
} as const;

const geminiSchema = JSON.parse(
  JSON.stringify(analysisSchema, (key, value) =>
    key === "additionalProperties" ? undefined : value,
  ),
);

function calculateSurvivalProbability(healthScore: number) {
  if (healthScore <= 0) {
    return [
      { label: "30 Days", probability: 0 },
      { label: "90 Days", probability: 0 },
      { label: "1 Year", probability: 0 },
      { label: "5 Years", probability: 0 },
    ];
  }

  return [
    { label: "30 Days", probability: Math.min(99, healthScore + 15) },
    { label: "90 Days", probability: Math.min(95, healthScore + 5) },
    { label: "1 Year", probability: Math.max(5, healthScore - 10) },
    { label: "5 Years", probability: Math.max(1, healthScore - 25) },
  ];
}

export async function POST(request: Request) {
  const apiKey = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "GOOGLE_API_KEY is not configured on the server." },
      { status: 500 },
    );
  }

  try {
    const body = await request.json();
    const image = typeof body.image === "string" ? body.image : "";
    if (!/^data:image\/(jpeg|jpg|png|webp);base64,/.test(image)) {
      return NextResponse.json(
        { error: "Please provide a JPG, PNG, or WebP image." },
        { status: 400 },
      );
    }
    if (image.length > 12_000_000) {
      return NextResponse.json(
        { error: "Image is too large. Please upload an image under 9 MB." },
        { status: 413 },
      );
    }

    const [header, encodedImage] = image.split(",", 2);
    const mimeType = header.slice(5, header.indexOf(";"));
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `Analyze this infrastructure image as a cautious visual inspection assistant. Return only valid JSON matching this schema:

${JSON.stringify(analysisSchema)}

Use only evidence visible in the image. Do not claim to have measured dimensions, material strength, construction age, hidden damage, or a guaranteed failure probability. For estimatedAge, use "Not determinable from image" unless the image contains an explicit readable date or sign. The healthScore is a visual condition score, not a structural safety certification. Return 0 for survival probabilities because the server calculates them from healthScore. Describe each defect with its visible location and evidence. Use lower confidence when the image is unclear. Recommend an in-person inspection for any potentially safety-critical observation.`,
                },
                { inlineData: { mimeType, data: encodedImage } },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.1,
            responseMimeType: "application/json",
            responseSchema: geminiSchema,
          },
        }),
      },
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error(
        "Google image analysis failed:",
        response.status,
        errorText,
      );
      return NextResponse.json(
        { error: "Google could not analyze this image right now." },
        { status: 502 },
      );
    }

    const data = await response.json();
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (typeof content !== "string") {
      return NextResponse.json(
        { error: "Google returned an empty analysis." },
        { status: 502 },
      );
    }

    const analysis = JSON.parse(content);
    const healthScore = Math.max(
      0,
      Math.min(100, Number(analysis.healthScore) || 0),
    );
    return NextResponse.json({
      ...analysis,
      healthScore,
      survivalProbability: calculateSurvivalProbability(healthScore),
    });
  } catch (error) {
    console.error("Infrastructure analysis error:", error);
    return NextResponse.json(
      { error: "Unable to analyze this image. Please try again." },
      { status: 500 },
    );
  }
}
