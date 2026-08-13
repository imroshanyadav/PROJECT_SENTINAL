'use client';

import { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Upload,
  ImageIcon,
  Brain,
  HeartPulse,
  Clock,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Loader2,
  ScanLine,
  Zap,
  Layers,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AnalysisResult {
  healthScore: number;
  riskLevel: 'Critical' | 'High' | 'Medium' | 'Low';
  survivalProbability: {
    label: string;
    probability: number;
  }[];
  detectedDefects: {
    type: string;
    severity: 'critical' | 'warning' | 'info';
    confidence: number;
    description: string;
  }[];
  infrastructureType: string;
  estimatedAge: string;
  materialComposition: string[];
  aiRecommendation: string;
  analysisConfidence: number;
}

function simulateAnalysis(fileName: string): AnalysisResult {
  const types = ['Bridge', 'Road Surface', 'Railway Track', 'Dam Wall', 'Building Column', 'Flyover Ramp', 'Tunnel Lining', 'Culvert'];
  const materials = [
    ['Reinforced Concrete', 'Steel Rebar'],
    ['Asphalt Concrete', 'Aggregate Base'],
    ['Steel Rails', 'Concrete Sleepers'],
    ['Mass Concrete', 'Earth Fill'],
    ['RC Frame', 'Brick Infill'],
    ['Prestressed Concrete', 'Steel Girders'],
    ['Cast-in-Place Concrete', 'Waterproof Membrane'],
    ['RCC Pipe', 'Stone Masonry'],
  ];

  const typeIndex = Math.floor(Math.random() * types.length);
  const healthScore = Math.floor(15 + Math.random() * 70);

  const defectPool: Record<string, { severity: 'critical' | 'warning' | 'info'; description: string }[]> = {
    Bridge: [
      { severity: 'critical', description: 'Longitudinal crack detected on support beam (0.6m x 12mm width)' },
      { severity: 'warning', description: 'Surface spalling on concrete deck exposing rebar' },
      { severity: 'warning', description: 'Efflorescence staining indicating moisture ingress' },
      { severity: 'info', description: 'Minor surface wear on expansion joints' },
    ],
    'Road Surface': [
      { severity: 'critical', description: 'Severe pothole with 18cm depth and 1.1m diameter' },
      { severity: 'warning', description: 'Alligator cracking pattern over 4.2m2 area' },
      { severity: 'warning', description: 'Rutting depression of 35mm in wheel path' },
      { severity: 'info', description: 'Fading lane markings requiring repaint' },
    ],
    'Railway Track': [
      { severity: 'critical', description: 'Rail head wear exceeding 8mm from original profile' },
      { severity: 'warning', description: 'Track gauge deviation of +5mm at measured section' },
      { severity: 'warning', description: 'Sleepers showing vertical cracking pattern' },
      { severity: 'info', description: 'Ballast contamination level at 22%' },
    ],
    'Dam Wall': [
      { severity: 'critical', description: 'Horizontal crack at mid-height section (2.1m length)' },
      { severity: 'warning', description: 'Seepage stains on downstream face' },
      { severity: 'warning', description: 'Surface erosion near spillway inlet' },
      { severity: 'info', description: 'Minor vegetation growth on crest' },
    ],
  };

  const defaultDefects = [
    { severity: 'critical' as const, description: 'Structural crack with visible width >5mm' },
    { severity: 'warning' as const, description: 'Surface degradation and material loss detected' },
    { severity: 'warning' as const, description: 'Moisture damage with discoloration patterns' },
    { severity: 'info' as const, description: 'Minor surface irregularities observed' },
  ];

  const defectSet = defectPool[types[typeIndex]] || defaultDefects;
  const numDefects = 2 + Math.floor(Math.random() * 3);
  const selectedDefects = defectSet.slice(0, numDefects).map((d) => ({
    type: d.description.split(' ').slice(0, 3).join(' '),
    severity: d.severity,
    confidence: Math.floor(72 + Math.random() * 24),
    description: d.description,
  }));

  const riskLevel = healthScore <= 25 ? 'Critical' : healthScore <= 50 ? 'High' : healthScore <= 75 ? 'Medium' : 'Low';

  const baseSurvival = healthScore;
  const survivalProbability = [
    { label: '30 Days', probability: Math.min(99, baseSurvival + 15 + Math.floor(Math.random() * 10)) },
    { label: '90 Days', probability: Math.min(95, baseSurvival + 5 + Math.floor(Math.random() * 10)) },
    { label: '1 Year', probability: Math.max(5, baseSurvival - 10 + Math.floor(Math.random() * 15)) },
    { label: '5 Years', probability: Math.max(1, baseSurvival - 25 + Math.floor(Math.random() * 15)) },
  ];

  const recommendations: Record<string, string> = {
    Critical: 'Immediate structural inspection required. Recommend load restrictions and emergency repairs within 48 hours. Deploy monitoring sensors for real-time tracking. Estimated repair timeline: 2-4 weeks with priority contractor allocation.',
    High: 'Schedule detailed inspection within 2 weeks. Prioritize repair of critical defects before next weather cycle. Implement temporary protective measures. Continuous monitoring recommended with 5-min sensor intervals.',
    Medium: 'Plan corrective maintenance within 30-60 days. Monitor defect progression through monthly drone surveys. Budget allocation for preventive repairs recommended. No immediate safety concerns but proactive action will prevent deterioration.',
    Low: 'Infrastructure in acceptable condition. Continue routine monitoring schedule. Minor defects can be addressed during next planned maintenance cycle. Next comprehensive inspection recommended in 6 months.',
  };

  return {
    healthScore,
    riskLevel,
    survivalProbability,
    detectedDefects: selectedDefects,
    infrastructureType: types[typeIndex],
    estimatedAge: `${Math.floor(5 + Math.random() * 45)} years`,
    materialComposition: materials[typeIndex] || materials[0],
    aiRecommendation: recommendations[riskLevel],
    analysisConfidence: Math.floor(78 + Math.random() * 17),
  };
}

const analysisSteps = [
  'Preprocessing image...',
  'Running crack detection model (U-Net)...',
  'Analyzing surface deterioration (YOLO)...',
  'Running corrosion analysis (Multi-Spectral)...',
  'Computing health score dimensions...',
  'Predicting failure probability (XGBoost)...',
  'Generating AI recommendations...',
];

const severityConfig = {
  critical: { icon: AlertTriangle, bg: 'bg-[#FEF2F2]', text: 'text-[#EF4444]', border: 'border-[#FECACA]', label: 'Critical' },
  warning: { icon: ShieldAlert, bg: 'bg-[#FFFBEB]', text: 'text-[#F59E0B]', border: 'border-[#FDE68A]', label: 'Warning' },
  info: { icon: CheckCircle2, bg: 'bg-[#F0FDFA]', text: 'text-[#14B8A6]', border: 'border-[#99F6E4]', label: 'Info' },
};

interface ImageAnalysisModalProps {
  open: boolean;
  onClose: () => void;
}

export function ImageAnalysisModal({ open, onClose }: ImageAnalysisModalProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const resetAndClose = useCallback(() => {
    setImageUrl(null);
    setFileName('');
    setIsAnalyzing(false);
    setAnalysisStep(0);
    setResult(null);
    setIsDragOver(false);
    onClose();
  }, [onClose]);

  const processFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return;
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
    [processFile]
  );

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) processFile(file);
    },
    [processFile]
  );

  const startAnalysis = useCallback(() => {
    if (!imageUrl) return;
    setIsAnalyzing(true);
    setAnalysisStep(0);

    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step < analysisSteps.length) {
        setAnalysisStep(step);
      } else {
        clearInterval(interval);
        const analysisResult = simulateAnalysis(fileName);
        setResult(analysisResult);
        setIsAnalyzing(false);
      }
    }, 700);
  }, [imageUrl, fileName]);

  const getHealthColor = (score: number) => {
    if (score >= 76) return '#22C55E';
    if (score >= 51) return '#F59E0B';
    return '#EF4444';
  };

  const getHealthLabel = (score: number) => {
    if (score >= 76) return 'Good';
    if (score >= 51) return 'Fair';
    if (score >= 26) return 'Poor';
    return 'Critical';
  };

  const getSurvivalColor = (prob: number) => {
    if (prob >= 80) return '#22C55E';
    if (prob >= 50) return '#F59E0B';
    return '#EF4444';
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
            transition={{ duration: 0.3, ease: 'easeOut' }}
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
                  <h2 className="text-[16px] font-bold text-[#111111]">AI Infrastructure Analysis</h2>
                  <p className="text-[12px] text-[#9CA3AF]">Upload an image for instant health assessment</p>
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
            <div className="overflow-y-auto custom-scrollbar p-6" style={{ maxHeight: 'calc(90vh - 73px)' }}>
              {/* Upload Area */}
              {!imageUrl && !result && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div
                    onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                    onDragLeave={() => setIsDragOver(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 ${
                      isDragOver
                        ? 'border-black bg-black/5'
                        : 'border-[#D1D5DB] hover:border-[#9CA3AF] hover:bg-white'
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
                      { icon: '🌉', label: 'Bridges', desc: 'Cracks, corrosion, deformation' },
                      { icon: '🛣️', label: 'Roads', desc: 'Potholes, rutting, alligator cracks' },
                      { icon: '🚂', label: 'Railways', desc: 'Track geometry, rail wear, sleepers' },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="bg-white rounded-xl p-4 text-center border border-[#E5E5E5]"
                      >
                        <span className="text-[24px]">{item.icon}</span>
                        <p className="text-[13px] font-semibold text-[#111111] mt-1">{item.label}</p>
                        <p className="text-[11px] text-[#9CA3AF] mt-0.5">{item.desc}</p>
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
                          <p className="text-[12px] text-white/80 font-medium">Uploaded Image</p>
                          <p className="text-[11px] text-white/60 truncate">{fileName}</p>
                        </div>
                      </div>
                    </div>

                    {/* Pre-Analysis Info */}
                    <div className="space-y-4">
                      <div className="bg-white rounded-2xl border border-[#E5E5E5] p-5">
                        <div className="flex items-center gap-2 mb-3">
                          <Brain className="w-4 h-4 text-[#14B8A6]" />
                          <p className="text-[14px] font-semibold text-[#111111]">Ready to Analyze</p>
                        </div>
                        <p className="text-[13px] text-[#6B6B6B] leading-relaxed">
                          Our AI models will analyze this image for structural defects,
                          surface deterioration, corrosion, and compute an overall
                          infrastructure health score with survival probability.
                        </p>
                      </div>

                      <div className="bg-white rounded-2xl border border-[#E5E5E5] p-5 space-y-3">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                          AI Models Used
                        </p>
                        {[
                          { name: 'U-Net Crack Detection', acc: '94%' },
                          { name: 'YOLO Pothole/Object Detection', acc: '89%' },
                          { name: 'Multi-Spectral Corrosion Analysis', acc: '82%' },
                          { name: 'XGBoost Failure Prediction', acc: '87%' },
                        ].map((model) => (
                          <div key={model.name} className="flex items-center justify-between">
                            <span className="text-[12px] text-[#6B6B6B]">{model.name}</span>
                            <span className="text-[12px] font-semibold text-[#14B8A6]">{model.acc}</span>
                          </div>
                        ))}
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
                          onClick={() => { setImageUrl(null); setFileName(''); }}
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
                          style={{ filter: 'brightness(0.7)' }}
                        />
                        {/* Scan line animation */}
                        <motion.div
                          className="absolute left-0 right-0 h-0.5 bg-[#14B8A6] shadow-[0_0_12px_#14B8A6]"
                          initial={{ top: '0%' }}
                          animate={{ top: '100%' }}
                          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                        />
                        {/* Grid overlay */}
                        <div className="absolute inset-0 opacity-20"
                          style={{
                            backgroundImage: 'linear-gradient(rgba(20,184,166,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(20,184,166,0.3) 1px, transparent 1px)',
                            backgroundSize: '40px 40px',
                          }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="bg-black/70 backdrop-blur-sm rounded-2xl px-6 py-4 flex items-center gap-3">
                            <Loader2 className="w-5 h-5 text-[#14B8A6] animate-spin" />
                            <div>
                              <p className="text-[13px] font-semibold text-white">AI Analyzing</p>
                              <p className="text-[11px] text-white/70">Processing infrastructure image...</p>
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
                                index <= analysisStep ? 'text-[#111111] font-medium' : 'text-[#9CA3AF]'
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
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                          <circle cx="60" cy="60" r="52" fill="none" stroke="#F5F5F0" strokeWidth="10" />
                          <motion.circle
                            cx="60" cy="60" r="52"
                            fill="none"
                            stroke={getHealthColor(result.healthScore)}
                            strokeWidth="10"
                            strokeLinecap="round"
                            strokeDasharray={`${(result.healthScore / 100) * 327} 327`}
                            initial={{ strokeDasharray: '0 327' }}
                            animate={{ strokeDasharray: `${(result.healthScore / 100) * 327} 327` }}
                            transition={{ duration: 1.5, ease: 'easeOut' }}
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-[36px] font-bold text-[#111111] leading-none">
                            {result.healthScore}
                          </span>
                          <span className="text-[11px] text-[#9CA3AF]">/ 100</span>
                        </div>
                      </div>
                      <p className="text-[14px] font-semibold text-[#111111]">
                        Infrastructure Health
                      </p>
                      <span
                        className={`text-[12px] font-semibold px-2.5 py-0.5 rounded-full mt-1 ${
                          result.healthScore >= 76
                            ? 'bg-[#F0FDF4] text-[#22C55E]'
                            : result.healthScore >= 51
                            ? 'bg-[#FFFBEB] text-[#F59E0B]'
                            : 'bg-[#FEF2F2] text-[#EF4444]'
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
                            { top: '25%', left: '30%' },
                            { top: '60%', left: '65%' },
                            { top: '40%', left: '50%' },
                            { top: '70%', left: '25%' },
                          ];
                          const pos = positions[i % positions.length];
                          return (
                            <motion.div
                              key={i}
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: 0.5 + i * 0.2, type: 'spring' }}
                              className="absolute"
                              style={pos}
                            >
                              <div
                                className={`w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold text-white ${
                                  defect.severity === 'critical'
                                    ? 'bg-[#EF4444]'
                                    : defect.severity === 'warning'
                                    ? 'bg-[#F59E0B]'
                                    : 'bg-[#14B8A6]'
                                }`}
                                style={{
                                  boxShadow: `0 0 0 3px ${
                                    defect.severity === 'critical'
                                      ? 'rgba(239,68,68,0.3)'
                                      : defect.severity === 'warning'
                                      ? 'rgba(245,158,11,0.3)'
                                      : 'rgba(20,184,166,0.3)'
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
                          <span className="text-[12px] font-medium text-[#111111]">{result.infrastructureType}</span>
                          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                            result.riskLevel === 'Critical'
                              ? 'bg-[#FEF2F2] text-[#EF4444]'
                              : result.riskLevel === 'High'
                              ? 'bg-[#FFFBEB] text-[#F59E0B]'
                              : result.riskLevel === 'Medium'
                              ? 'bg-[#F0FDFA] text-[#14B8A6]'
                              : 'bg-[#F0FDF4] text-[#22C55E]'
                          }`}>
                            {result.riskLevel} Risk
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Survival Probability */}
                    <div className="bg-white rounded-2xl border border-[#E5E5E5] p-5">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-4 h-4 text-[#111111]" />
                        <p className="text-[14px] font-semibold text-[#111111]">Survival Probability</p>
                      </div>
                      <p className="text-[12px] text-[#9CA3AF] mb-4">
                        Likelihood of surviving without major failure
                      </p>
                      <div className="space-y-4">
                        {result.survivalProbability.map((item) => (
                          <div key={item.label}>
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-[12px] font-medium text-[#6B6B6B]">{item.label}</span>
                              <span
                                className="text-[14px] font-bold"
                                style={{ color: getSurvivalColor(item.probability) }}
                              >
                                {item.probability}%
                              </span>
                            </div>
                            <div className="h-2 bg-[#F5F5F0] rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${item.probability}%` }}
                                transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
                                className="h-full rounded-full"
                                style={{ backgroundColor: getSurvivalColor(item.probability) }}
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
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold ${
                                  defect.severity === 'critical'
                                    ? 'bg-[#EF4444]'
                                    : defect.severity === 'warning'
                                    ? 'bg-[#F59E0B]'
                                    : 'bg-[#14B8A6]'
                                }`}>
                                  {index + 1}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-1">
                                    <DefectIcon className={`w-3.5 h-3.5 ${config.text}`} />
                                    <span className={`text-[12px] font-semibold ${config.text}`}>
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
                            <p className="text-[11px] text-[#9CA3AF]">Est. Age</p>
                            <p className="text-[13px] font-semibold text-[#111111]">
                              {result.estimatedAge}
                            </p>
                          </div>
                          <div className="bg-[#F5F5F0] rounded-xl p-3 col-span-2">
                            <p className="text-[11px] text-[#9CA3AF]">Materials</p>
                            <p className="text-[13px] font-semibold text-[#111111]">
                              {result.materialComposition.join(', ')}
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
                            setFileName('');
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