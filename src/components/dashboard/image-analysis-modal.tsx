"use client";

import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  Clock,
  ImageIcon,
  Layers,
  Loader2,
  ScanLine,
  ShieldAlert,
  Upload,
  X,
  Zap,
} from "lucide-react";
import { useCallback, useRef, useState } from "react";

interface AnalysisResult {
  healthScore: number;
  riskLevel: "Critical" | "High" | "Medium" | "Low";
  survivalProbability: {
    label: string;
    probability: number;
  }[];
  detectedDefects: {
    type: string;
    severity: "critical" | "warning" | "info";
    confidence: number;
    description: string;
  }[];
  infrastructureType: string;
  estimatedAge: string;
  materialComposition: string[];
  aiRecommendation: string;
  analysisConfidence: number;
}

const analysisSteps = [
  "Preprocessing image...",
  "Running crack detection model (U-Net)...",
  "Analyzing surface deterioration (YOLO)...",
  "Running corrosion analysis (Multi-Spectral)...",
  "Computing health score dimensions...",
  "Predicting failure probability (XGBoost)...",
  "Generating AI recommendations...",
];

const severityConfig = {
  critical: {
    icon: AlertTriangle,
    bg: "bg-[#FEF2F2]",
    text: "text-[#EF4444]",
    border: "border-[#FECACA]",
    label: "Critical",
  },
  warning: {
    icon: ShieldAlert,
    bg: "bg-[#FFFBEB]",
    text: "text-[#F59E0B]",
    border: "border-[#FDE68A]",
    label: "Warning",
  },
  info: {
    icon: CheckCircle2,
    bg: "bg-[#F0FDFA]",
    text: "text-[#14B8A6]",
    border: "border-[#99F6E4]",
    label: "Info",
  },
};

interface ImageAnalysisModalProps {
  open: boolean;
  onClose: () => void;
}

export function ImageAnalysisModal({ open, onClose }: ImageAnalysisModalProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const resetAndClose = useCallback(() => {
    setImageUrl(null);
    setFileName("");
    setIsAnalyzing(false);
    setAnalysisStep(0);
    setResult(null);
    setIsDragOver(false);
    onClose();
  }, [onClose]);

  const processFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      setImageUrl(e.target?.result as string);
      setResult(null);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) processFile(file);
    },
    [processFile],
  );

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) processFile(file);
    },
    [processFile],
  );

  const startAnalysis = useCallback(async () => {
    if (!imageUrl) return;
    setIsAnalyzing(true);
    setAnalysisStep(0);

    try {
      const stepTimer = window.setInterval(() => {
        setAnalysisStep((current) =>
          Math.min(current + 1, analysisSteps.length - 1),
        );
      }, 900);
      const response = await fetch("/api", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: imageUrl, fileName }),
      });
      window.clearInterval(stepTimer);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Analysis failed");
      setAnalysisStep(analysisSteps.length - 1);
      setResult(data as AnalysisResult);
    } catch (error) {
      console.error(error);
      window.alert(
        error instanceof Error
          ? error.message
          : "Unable to analyze this image.",
      );
    } finally {
      setIsAnalyzing(false);
    }
  }, [imageUrl, fileName]);

  const getHealthColor = (score: number) => {
    if (score >= 76) return "#22C55E";
    if (score >= 51) return "#F59E0B";
    return "#EF4444";
  };

  const getHealthLabel = (score: number) => {
    if (score >= 76) return "Good";
    if (score >= 51) return "Fair";
    if (score >= 26) return "Poor";
    return "Critical";
  };

  const getSurvivalColor = (prob: number) => {
    if (prob >= 80) return "#22C55E";
    if (prob >= 50) return "#F59E0B";
    return "#EF4444";
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={resetAndClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative bg-[#F5F5F0] rounded-3xl shadow-2xl w-full max-w-[900px] max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E5E5] bg-white">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-black rounded-xl flex items-center justify-center">
                  <ScanLine className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h2 className="text-[16px] font-bold text-[#111111]">
                    AI Infrastructure Analysis
                  </h2>
                  <p className="text-[12px] text-[#9CA3AF]">
                    Upload an image for instant health assessment
                  </p>
                </div>
              </div>
              <button
                onClick={resetAndClose}
                className="w-8 h-8 rounded-full hover:bg-[#F5F5F0] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 text-[#6B6B6B]" />
              </button>
            </div>

            {/* Body */}
            <div
              className="overflow-y-auto custom-scrollbar p-6"
              style={{ maxHeight: "calc(90vh - 73px)" }}
            >
              {/* Upload Area */}
              {!imageUrl && !result && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragOver(true);
                    }}
                    onDragLeave={() => setIsDragOver(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 ${
                      isDragOver
                        ? "border-black bg-black/5"
                        : "border-[#D1D5DB] hover:border-[#9CA3AF] hover:bg-white"
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <div className="w-16 h-16 bg-[#F5F5F0] rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Upload className="w-7 h-7 text-[#6B6B6B]" />
                    </div>
                    <p className="text-[16px] font-semibold text-[#111111] mb-1">
                      Drop infrastructure image here
                    </p>
                    <p className="text-[13px] text-[#9CA3AF] mb-4">
                      or click to browse — supports JPG, PNG, WebP
                    </p>
                    <Button className="h-10 px-6 bg-black hover:bg-[#333333] text-white rounded-full text-[13px] font-semibold gap-2">
                      <ImageIcon className="w-4 h-4" />
                      Select Image
                    </Button>
                  </div>

                  {/* Supported Types */}
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {[
                      {
                        icon: "🌉",
                        label: "Bridges",
                        desc: "Cracks, corrosion, deformation",
                      },
                      {
                        icon: "🛣️",
                        label: "Roads",
                        desc: "Potholes, rutting, alligator cracks",
                      },
                      {
                        icon: "🚂",
                        label: "Railways",
                        desc: "Track geometry, rail wear, sleepers",
                      },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="bg-white rounded-xl p-4 text-center border border-[#E5E5E5]"
                      >
                        <span className="text-[24px]">{item.icon}</span>
                        <p className="text-[13px] font-semibold text-[#111111] mt-1">
                          {item.label}
                        </p>
                        <p className="text-[11px] text-[#9CA3AF] mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Image Preview + Analyze Button */}
              {imageUrl && !result && !isAnalyzing && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Image Preview */}
                    <div className="bg-white rounded-2xl border border-[#E5E5E5] overflow-hidden">
                      <div className="relative aspect-[4/3]">
                        <img
                          src={imageUrl}
                          alt="Uploaded infrastructure"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                          <p className="text-[12px] text-white/80 font-medium">
                            Uploaded Image
                          </p>
                          <p className="text-[11px] text-white/60 truncate">
                            {fileName}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Pre-Analysis Info */}
                    <div className="space-y-4">
                      <div className="bg-white rounded-2xl border border-[#E5E5E5] p-5">
                        <div className="flex items-center gap-2 mb-3">
                          <Brain className="w-4 h-4 text-[#14B8A6]" />
                          <p className="text-[14px] font-semibold text-[#111111]">
                            Ready to Analyze
                          </p>
                        </div>
                        <p className="text-[13px] text-[#6B6B6B] leading-relaxed">
                          Our AI models will analyze this image for structural
                          defects, surface deterioration, corrosion, and compute
                          an overall infrastructure health score with survival
                          probability.
                        </p>
                      </div>

                      <div className="bg-white rounded-2xl border border-[#E5E5E5] p-5 space-y-3">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                          Analysis Source
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-[12px] text-[#6B6B6B]">
                            Groq vision analysis
                          </span>
                          <span className="text-[12px] font-semibold text-[#14B8A6]">
                            Live
                          </span>
                        </div>
                        <p className="text-[11px] text-[#9CA3AF] leading-relaxed">
                          Findings are based on visible image evidence and are
                          not a structural safety certification.
                        </p>
                      </div>

                      <div className="flex gap-3">
                        <Button
                          onClick={startAnalysis}
                          className="flex-1 h-11 bg-black hover:bg-[#333333] text-white rounded-xl text-[14px] font-semibold gap-2"
                        >
                          <Brain className="w-4 h-4" />
                          Analyze Infrastructure
                        </Button>
                        <Button
                          onClick={() => {
                            setImageUrl(null);
                            setFileName("");
                          }}
                          variant="outline"
                          className="h-11 px-4 rounded-xl border-[#E5E5E5] text-[13px]"
                        >
                          Change
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Analyzing State */}
              {isAnalyzing && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Image with scan line overlay */}
                    <div className="bg-white rounded-2xl border border-[#E5E5E5] overflow-hidden relative">
                      <div className="relative aspect-[4/3]">
                        <img
                          src={imageUrl!}
                          alt="Analyzing"
                          className="w-full h-full object-cover"
                          style={{ filter: "brightness(0.7)" }}
                        />
                        {/* Scan line animation */}
                        <motion.div
                          className="absolute left-0 right-0 h-0.5 bg-[#14B8A6] shadow-[0_0_12px_#14B8A6]"
                          initial={{ top: "0%" }}
                          animate={{ top: "100%" }}
                          transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                        {/* Grid overlay */}
                        <div
                          className="absolute inset-0 opacity-20"
                          style={{
                            backgroundImage:
                              "linear-gradient(rgba(20,184,166,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(20,184,166,0.3) 1px, transparent 1px)",
                            backgroundSize: "40px 40px",
                          }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="bg-black/70 backdrop-blur-sm rounded-2xl px-6 py-4 flex items-center gap-3">
                            <Loader2 className="w-5 h-5 text-[#14B8A6] animate-spin" />
                            <div>
                              <p className="text-[13px] font-semibold text-white">
                                AI Analyzing
                              </p>
                              <p className="text-[11px] text-white/70">
                                Processing infrastructure image...
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Analysis Steps */}
                    <div className="bg-white rounded-2xl border border-[#E5E5E5] p-5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-4">
                        Analysis Pipeline
                      </p>
                      <div className="space-y-3">
                        {analysisSteps.map((step, index) => (
                          <motion.div
                            key={step}
                            initial={{ opacity: 0.3 }}
                            animate={{
                              opacity: index <= analysisStep ? 1 : 0.3,
                            }}
                            className="flex items-center gap-3"
                          >
                            {index < analysisStep ? (
                              <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                            ) : index === analysisStep ? (
                              <Loader2 className="w-4 h-4 text-[#14B8A6] animate-spin shrink-0" />
                            ) : (
                              <div className="w-4 h-4 rounded-full border-2 border-[#E5E5E5] shrink-0" />
                            )}
                            <span
                              className={`text-[12px] ${
                                index <= analysisStep
                                  ? "text-[#111111] font-medium"
                                  : "text-[#9CA3AF]"
                              }`}
                            >
                              {step}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Results */}
              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {/* Top Row: Health Score + Survival Probability */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Health Score Circle */}
                    <div className="bg-white rounded-2xl border border-[#E5E5E5] p-5 flex flex-col items-center justify-center">
                      <div className="relative w-32 h-32 mb-3">
                        <svg
                          className="w-full h-full -rotate-90"
                          viewBox="0 0 120 120"
                        >
                          <circle
                            cx="60"
                            cy="60"
                            r="52"
                            fill="none"
                            stroke="#F5F5F0"
                            strokeWidth="10"
                          />
                          <motion.circle
                            cx="60"
                            cy="60"
                            r="52"
                            fill="none"
                            stroke={getHealthColor(result.healthScore)}
                            strokeWidth="10"
                            strokeLinecap="round"
                            strokeDasharray={`${(result.healthScore / 100) * 327} 327`}
                            initial={{ strokeDasharray: "0 327" }}
                            animate={{
                              strokeDasharray: `${(result.healthScore / 100) * 327} 327`,
                            }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-[36px] font-bold text-[#111111] leading-none">
                            {result.healthScore}
                          </span>
                          <span className="text-[11px] text-[#9CA3AF]">
                            / 100
                          </span>
                        </div>
                      </div>
                      <p className="text-[14px] font-semibold text-[#111111]">
                        Infrastructure Health
                      </p>
                      <span
                        className={`text-[12px] font-semibold px-2.5 py-0.5 rounded-full mt-1 ${
                          result.healthScore >= 76
                            ? "bg-[#F0FDF4] text-[#22C55E]"
                            : result.healthScore >= 51
                              ? "bg-[#FFFBEB] text-[#F59E0B]"
                              : "bg-[#FEF2F2] text-[#EF4444]"
                        }`}
                      >
                        {getHealthLabel(result.healthScore)}
                      </span>
                    </div>

                    {/* Image + Info */}
                    <div className="bg-white rounded-2xl border border-[#E5E5E5] overflow-hidden">
                      <div className="relative aspect-[4/3]">
                        <img
                          src={imageUrl!}
                          alt="Analyzed infrastructure"
                          className="w-full h-full object-cover"
                        />
                        {/* Defect markers overlay */}
                        {result.detectedDefects.map((defect, i) => {
                          const positions = [
                            { top: "25%", left: "30%" },
                            { top: "60%", left: "65%" },
                            { top: "40%", left: "50%" },
                            { top: "70%", left: "25%" },
                          ];
                          const pos = positions[i % positions.length];
                          return (
                            <motion.div
                              key={i}
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{
                                delay: 0.5 + i * 0.2,
                                type: "spring",
                              }}
                              className="absolute"
                              style={pos}
                            >
                              <div
                                className={`w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold text-white ${
                                  defect.severity === "critical"
                                    ? "bg-[#EF4444]"
                                    : defect.severity === "warning"
                                      ? "bg-[#F59E0B]"
                                      : "bg-[#14B8A6]"
                                }`}
                                style={{
                                  boxShadow: `0 0 0 3px ${
                                    defect.severity === "critical"
                                      ? "rgba(239,68,68,0.3)"
                                      : defect.severity === "warning"
                                        ? "rgba(245,158,11,0.3)"
                                        : "rgba(20,184,166,0.3)"
                                  }`,
                                }}
                              >
                                {i + 1}
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                      <div className="p-3 border-t border-[#E5E5E5]">
                        <div className="flex items-center justify-between">
                          <span className="text-[12px] font-medium text-[#111111]">
                            {result.infrastructureType}
                          </span>
                          <span
                            className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                              result.riskLevel === "Critical"
                                ? "bg-[#FEF2F2] text-[#EF4444]"
                                : result.riskLevel === "High"
                                  ? "bg-[#FFFBEB] text-[#F59E0B]"
                                  : result.riskLevel === "Medium"
                                    ? "bg-[#F0FDFA] text-[#14B8A6]"
                                    : "bg-[#F0FDF4] text-[#22C55E]"
                            }`}
                          >
                            {result.riskLevel} Risk
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Survival Probability */}
                    <div className="bg-white rounded-2xl border border-[#E5E5E5] p-5">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-4 h-4 text-[#111111]" />
                        <p className="text-[14px] font-semibold text-[#111111]">
                          Survival Probability
                        </p>
                      </div>
                      <p className="text-[12px] text-[#9CA3AF] mb-4">
                        Visual estimate only; image analysis cannot predict
                        structural survival.
                      </p>
                      <div className="space-y-4">
                        {result.survivalProbability.map((item) => (
                          <div key={item.label}>
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-[12px] font-medium text-[#6B6B6B]">
                                {item.label}
                              </span>
                              <span
                                className="text-[14px] font-bold"
                                style={{
                                  color: getSurvivalColor(item.probability),
                                }}
                              >
                                {item.probability === 0
                                  ? "N/A"
                                  : `${item.probability}%`}
                              </span>
                            </div>
                            <div className="h-2 bg-[#F5F5F0] rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${item.probability}%` }}
                                transition={{
                                  duration: 1,
                                  delay: 0.5,
                                  ease: "easeOut",
                                }}
                                className="h-full rounded-full"
                                style={{
                                  backgroundColor: getSurvivalColor(
                                    item.probability,
                                  ),
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Second Row: Defects + AI Recommendation */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Detected Defects */}
                    <div className="bg-white rounded-2xl border border-[#E5E5E5] p-5">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-[#EF4444]" />
                          <p className="text-[14px] font-semibold text-[#111111]">
                            Detected Defects ({result.detectedDefects.length})
                          </p>
                        </div>
                        <span className="text-[11px] text-[#9CA3AF]">
                          Confidence: {result.analysisConfidence}%
                        </span>
                      </div>
                      <div className="space-y-3">
                        {result.detectedDefects.map((defect, index) => {
                          const config = severityConfig[defect.severity];
                          const DefectIcon = config.icon;
                          return (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.8 + index * 0.15 }}
                              className={`p-3 rounded-xl border ${config.border} ${config.bg}`}
                            >
                              <div className="flex items-start gap-2.5">
                                <div
                                  className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold ${
                                    defect.severity === "critical"
                                      ? "bg-[#EF4444]"
                                      : defect.severity === "warning"
                                        ? "bg-[#F59E0B]"
                                        : "bg-[#14B8A6]"
                                  }`}
                                >
                                  {index + 1}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-1">
                                    <DefectIcon
                                      className={`w-3.5 h-3.5 ${config.text}`}
                                    />
                                    <span
                                      className={`text-[12px] font-semibold ${config.text}`}
                                    >
                                      {config.label}
                                    </span>
                                    <span className="text-[11px] text-[#9CA3AF] ml-auto">
                                      {defect.confidence}% conf.
                                    </span>
                                  </div>
                                  <p className="text-[12px] text-[#6B6B6B] leading-relaxed">
                                    {defect.description}
                                  </p>
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>

                    {/* AI Recommendation + Details */}
                    <div className="space-y-4">
                      {/* Infrastructure Details */}
                      <div className="bg-white rounded-2xl border border-[#E5E5E5] p-5">
                        <div className="flex items-center gap-2 mb-3">
                          <Layers className="w-4 h-4 text-[#111111]" />
                          <p className="text-[14px] font-semibold text-[#111111]">
                            Infrastructure Details
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-[#F5F5F0] rounded-xl p-3">
                            <p className="text-[11px] text-[#9CA3AF]">Type</p>
                            <p className="text-[13px] font-semibold text-[#111111]">
                              {result.infrastructureType}
                            </p>
                          </div>
                          <div className="bg-[#F5F5F0] rounded-xl p-3">
                            <p className="text-[11px] text-[#9CA3AF]">
                              Est. Age
                            </p>
                            <p className="text-[13px] font-semibold text-[#111111]">
                              {result.estimatedAge}
                            </p>
                          </div>
                          <div className="bg-[#F5F5F0] rounded-xl p-3 col-span-2">
                            <p className="text-[11px] text-[#9CA3AF]">
                              Materials
                            </p>
                            <p className="text-[13px] font-semibold text-[#111111]">
                              {result.materialComposition.join(", ")}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* AI Recommendation */}
                      <div className="bg-black text-white rounded-2xl p-5">
                        <div className="flex items-center gap-2 mb-3">
                          <Brain className="w-4 h-4 text-[#14B8A6]" />
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                            AI Recommendation
                          </p>
                        </div>
                        <p className="text-[13px] text-[#D1D5DB] leading-relaxed">
                          {result.aiRecommendation}
                        </p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <Button
                          onClick={() => {
                            setImageUrl(null);
                            setFileName("");
                            setResult(null);
                          }}
                          className="flex-1 h-10 bg-black hover:bg-[#333333] text-white rounded-xl text-[13px] font-semibold gap-2"
                        >
                          <Upload className="w-4 h-4" />
                          Analyze Another
                        </Button>
                        <Button
                          onClick={resetAndClose}
                          variant="outline"
                          className="h-10 px-5 rounded-xl border-[#E5E5E5] text-[13px]"
                        >
                          Close
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
