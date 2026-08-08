import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  HeartPulse, 
  Activity, 
  Dna, 
  Brain, 
  Play, 
  ChevronRight, 
  Stethoscope, 
  ChartBar, 
  FileText, 
  Sparkles,
  ShieldCheck,
  GitCompare,
  ArrowRight,
  CheckCircle2,
  Lock,
  Zap,
  Globe
} from 'lucide-react';

const Splash = ({ onComplete }) => {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center olive-gradient overflow-hidden"
      exit={{ opacity: 0, filter: "blur(20px)" }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Floating Particles */}
      <motion.div className="absolute inset-0 opacity-20 pointer-events-none">
        <HeartPulse className="absolute top-20 left-[20%] text-white w-12 h-12 animate-float" />
        <Dna className="absolute top-40 right-[25%] text-white w-16 h-16 animate-float" style={{ animationDelay: '1s' }} />
        <Brain className="absolute bottom-32 left-[30%] text-white w-14 h-14 animate-float" style={{ animationDelay: '2s' }} />
        <Activity className="absolute bottom-40 right-[20%] text-white w-12 h-12 animate-float" style={{ animationDelay: '1.5s' }} />
      </motion.div>

      {/* Main Logo & Text */}
      <motion.div
        className="relative z-10 flex flex-col items-center"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="relative mb-6">
          <motion.div
            className="absolute inset-0 bg-white/30 blur-2xl rounded-full"
            animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <HeartPulse className="w-20 h-20 text-white relative z-10 animate-heartbeat" />
        </div>
        
        <motion.h1 
          className="text-5xl font-black text-white mb-2 tracking-tight"
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          MediAI
        </motion.h1>
        
        <motion.p 
          className="text-white/80 text-base font-semibold mb-8"
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Clinical Multimodal Intelligence
        </motion.p>

        {/* Loading Progress */}
        <motion.div 
          className="w-56 flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              onAnimationComplete={() => {
                setTimeout(onComplete, 300);
              }}
            />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default function Landing() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeDemoTab, setActiveDemoTab] = useState("blood");
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/auth');
  };

  const demoData = {
    blood: {
      title: "Lipid Profile & Glucose Report",
      score: 94,
      status: "Optimal Balance",
      extracted: [
        { name: "Fasting Blood Sugar", val: "92 mg/dL", target: "70-99", status: "Optimal" },
        { name: "Total Cholesterol", val: "175 mg/dL", target: "<200", status: "Normal" },
        { name: "HbA1c Level", val: "5.4%", target: "<5.7", status: "Healthy" }
      ]
    },
    cbc: {
      title: "Complete Blood Count (CBC)",
      score: 91,
      status: "Normal Ranges",
      extracted: [
        { name: "Hemoglobin", val: "14.2 g/dL", target: "13.8-17.2", status: "Optimal" },
        { name: "WBC Count", val: "6,500 /uL", target: "4,500-11,000", status: "Normal" },
        { name: "Platelet Count", val: "250,000 /uL", target: "150-450k", status: "Normal" }
      ]
    },
    prescription: {
      title: "Handwritten Doctor Prescription",
      score: 98,
      status: "OCR Decoded",
      extracted: [
        { name: "Metformin 500mg", val: "1 Tab Daily", target: "After Breakfast", status: "Decoded" },
        { name: "Vitamin D3 60k IU", val: "1 Capsule / Week", target: "With Milk", status: "Decoded" },
        { name: "Omega 3 Fish Oil", val: "1 Softgel Daily", target: "After Dinner", status: "Decoded" }
      ]
    }
  };

  const currentDemo = demoData[activeDemoTab];

  return (
    <div className="relative min-h-screen bg-[#fafcfa] text-gray-900 overflow-hidden font-sans selection:bg-primary/30">
      <AnimatePresence>
        {showSplash && <Splash onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      {/* Main Landing Content */}
      <div className="relative z-10">
        
        {/* Background Ambient Orbs */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-secondary/15 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/4 pointer-events-none" />

        {/* Navbar */}
        <nav className="relative z-20 flex justify-between items-center px-6 md:px-12 py-6 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl olive-gradient flex items-center justify-center text-white shadow-md">
              <HeartPulse size={22} className="animate-heartbeat" />
            </div>
            <span className="text-2xl font-black text-gray-900 tracking-tight">MediAI</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-xs font-bold text-gray-600">
            <a href="#features" className="hover:text-primary transition-colors">Platform Features</a>
            <a href="#demo" className="hover:text-primary transition-colors">Live Interactive Demo</a>
            <a href="#how" className="hover:text-primary transition-colors">How It Works</a>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={handleGetStarted}
              className="px-6 py-2.5 bg-primary hover:bg-secondary text-white rounded-2xl font-bold text-xs transition shadow-md shadow-primary/25 cursor-pointer"
            >
              Access Portal
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <main className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 pt-12 pb-24 grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Content (7 Cols) */}
          <motion.div 
            className="lg:col-span-7 space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: showSplash ? 0 : 1, y: showSplash ? 30 : 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-xs border border-primary/20 backdrop-blur-sm">
              <Sparkles size={14} className="text-primary animate-pulse" />
              Multimodal Clinical Intelligence
            </div>

            <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-[1.1] tracking-tight">
              Transform Medical Records into <span className="text-primary">Actionable Insights.</span>
            </h1>

            <p className="text-gray-600 text-base md:text-lg leading-relaxed font-medium max-w-xl">
              Upload diagnostic PDFs, scan handwritten prescriptions, compare chronological biomarker trends, and get patient-friendly AI readouts in seconds.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={handleGetStarted}
                className="group relative px-8 py-4 bg-primary text-white rounded-2xl font-bold text-sm shadow-xl shadow-primary/30 hover:bg-secondary transition-all flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <span>Launch MediAI Free</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <a
                href="#demo"
                className="px-8 py-4 bg-white text-gray-800 rounded-2xl font-bold text-sm border border-gray-200 hover:bg-soft-bg transition flex items-center justify-center gap-2 shadow-sm"
              >
                <Play size={16} className="text-primary" fill="currentColor" />
                <span>Explore Live Demo</span>
              </a>
            </div>

            {/* Micro Feature Indicators */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200/60 max-w-lg">
              <div>
                <span className="text-xl font-black text-gray-900">99.4%</span>
                <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mt-0.5">OCR Accuracy</p>
              </div>
              <div>
                <span className="text-xl font-black text-primary">Instant</span>
                <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mt-0.5">Report Parsing</p>
              </div>
              <div>
                <span className="text-xl font-black text-gray-900">HIPAA</span>
                <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mt-0.5">Secure Engine</p>
              </div>
            </div>
          </motion.div>

          {/* Right Floating Interactive Widget (5 Cols) */}
          <motion.div 
            className="lg:col-span-5"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: showSplash ? 0 : 1, scale: showSplash ? 0.9 : 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass-panel p-6 shadow-2xl rounded-[32px] border border-white space-y-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
              
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <Brain size={18} />
                  </div>
                  <span className="font-bold text-xs text-gray-900">Live AI Clinical Preview</span>
                </div>
                <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider border border-emerald-200">
                  Real-time Parsing
                </span>
              </div>

              {/* Demo Tabs */}
              <div className="flex bg-gray-100/80 p-1 rounded-xl text-[11px] font-bold">
                {[
                  { id: "blood", label: "Blood Test" },
                  { id: "cbc", label: "CBC Report" },
                  { id: "prescription", label: "Prescription" }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveDemoTab(t.id)}
                    className={`flex-1 py-1.5 rounded-lg transition cursor-pointer ${
                      activeDemoTab === t.id ? "bg-white text-primary shadow-sm" : "text-gray-500 hover:text-gray-900"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Demo Result Display */}
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeDemoTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="bg-white/80 p-4 rounded-2xl border border-gray-100 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-gray-900">{currentDemo.title}</span>
                      <span className="text-xs font-black text-primary">{currentDemo.score}% Health Index</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full w-[94%]" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Extracted Clinical Biomarkers</span>
                    {currentDemo.extracted.map((item, i) => (
                      <div key={i} className="p-3 rounded-xl bg-white/60 border border-gray-100 flex justify-between items-center text-xs">
                        <div>
                          <p className="font-bold text-gray-900">{item.name}</p>
                          <p className="text-[10px] text-gray-400">Target: {item.target}</p>
                        </div>
                        <div className="text-right">
                          <span className="font-extrabold text-primary">{item.val}</span>
                          <p className="text-[10px] text-emerald-600 font-bold">{item.status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <button
                onClick={handleGetStarted}
                className="w-full bg-primary hover:bg-secondary text-white py-3 rounded-xl font-bold text-xs transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Analyze Your Own Records Now</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>

        </main>

        {/* Features Section */}
        <section id="features" className="max-w-7xl mx-auto px-6 md:px-12 py-20 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
              Platform Architecture
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
              Engineered for Complete Clinical Clarity
            </h2>
            <p className="text-gray-600 text-sm font-medium">
              A integrated digital suite combining computer vision OCR, multimodal LLMs, and chronological trend analytics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <FileText size={24} className="text-primary" />,
                title: "Multimodal Report AI",
                desc: "Analyzes blood tests, CBC, urine screens, and imaging reports to generate instant sentence readouts."
              },
              {
                icon: <GitCompare size={24} className="text-primary" />,
                title: "Biomarker Delta Comparison",
                desc: "Align two diagnostic reports side-by-side to track parameter shifts, risk meters, and health score changes."
              },
              {
                icon: <Stethoscope size={24} className="text-primary" />,
                title: "Prescription OCR Decoder",
                desc: "Converts messy handwritten doctor notes into clear dosage schedules, warnings, and digital medicine logs."
              },
              {
                icon: <Brain size={24} className="text-primary" />,
                title: "Multilingual Health Assistant",
                desc: "Ask questions in English, Hindi, or Odia and receive patient-friendly explanations with medical disclaimers."
              }
            ].map((feat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className="glass-card p-6 rounded-3xl space-y-4 hover:shadow-xl hover:shadow-primary/5 transition border border-white/80"
              >
                <div className="w-12 h-12 rounded-2xl bg-soft-bg flex items-center justify-center shadow-inner">
                  {feat.icon}
                </div>
                <h3 className="font-black text-base text-gray-900">{feat.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed font-medium">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how" className="max-w-7xl mx-auto px-6 md:px-12 py-20 border-t border-gray-200/60">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
                Simple 3-Step Process
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
                How MediAI Works for Patients & Doctors
              </h2>
              <p className="text-gray-600 text-sm font-medium leading-relaxed">
                No medical background needed. Upload your document file or image, and let our AI engine decode the biological markers.
              </p>

              <button
                onClick={handleGetStarted}
                className="mt-4 px-6 py-3.5 bg-primary hover:bg-secondary text-white font-bold rounded-2xl text-xs transition shadow-md inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Get Started Instantly</span>
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {[
                { step: "01", title: "Upload Diagnostic Document", desc: "Drag & drop PDF lab reports, blood work, CBC screens, or prescription photos." },
                { step: "02", title: "Multimodal AI Parsing", desc: "Gemini 3.5 extracts chemical parameters, compares reference limits, and flags risks." },
                { step: "03", title: "Interactive Health Dashboard", desc: "View decoded readouts, compare report deltas, build action plans, and ask questions." }
              ].map((s, idx) => (
                <div key={idx} className="glass-panel p-6 rounded-3xl flex gap-6 items-start hover:shadow-lg transition">
                  <span className="text-3xl font-black text-primary/40 shrink-0">{s.step}</span>
                  <div>
                    <h4 className="font-black text-base text-gray-900">{s.title}</h4>
                    <p className="text-xs text-gray-600 font-medium leading-relaxed mt-1">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-gray-200/60 bg-white py-10 px-6 md:px-12 text-center text-xs font-medium text-gray-500">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <HeartPulse size={20} className="text-primary animate-pulse" />
              <span className="font-black text-sm text-gray-900">MediAI</span>
            </div>
            <p>© 2026 MediAI Clinical Systems. All rights reserved.</p>
            <div className="flex gap-6 text-gray-500">
              <a href="#" className="hover:text-primary transition">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition">Terms of Service</a>
              <a href="#" className="hover:text-primary transition">Clinical Disclaimer</a>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
