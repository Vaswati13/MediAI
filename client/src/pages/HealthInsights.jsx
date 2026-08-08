import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  Heart,
  Moon,
  Droplet,
  Flame,
  ArrowUpRight,
  TrendingUp,
  Brain,
  Coffee,
  Sun,
  Sparkles,
  Zap,
  CheckCircle2,
  X,
  RefreshCw,
  Clock,
  ShieldCheck,
  ChevronRight,
  Watch,
  SlidersHorizontal
} from "lucide-react";

function HealthInsights() {
  const [activeTimeframe, setActiveTimeframe] = useState("30d");
  const [selectedDiscovery, setSelectedDiscovery] = useState(null);
  const [generatingPlan, setGeneratingPlan] = useState(false);
  const [planGenerated, setPlanGenerated] = useState(false);
  const [completedActions, setCompletedActions] = useState({});

  const timeframeData = {
    "7d": {
      score: 96,
      scoreStatus: "Peak Vitality",
      hrv: "72 ms",
      hrvTrend: "+18%",
      sleep: "8h 05m",
      sleepTrend: "+12%",
      metabolic: "2,610 kcal",
      metabolicTrend: "+6%",
      hydration: "2.4 L",
      hydrationTrend: "+5%"
    },
    "30d": {
      score: 92,
      scoreStatus: "Optimal",
      hrv: "68 ms",
      hrvTrend: "+12%",
      sleep: "7h 42m",
      sleepTrend: "+8%",
      metabolic: "2,450 kcal",
      metabolicTrend: "+4%",
      hydration: "1.8 L",
      hydrationTrend: "-15%"
    },
    "90d": {
      score: 89,
      scoreStatus: "Consistent",
      hrv: "64 ms",
      hrvTrend: "+5%",
      sleep: "7h 20m",
      sleepTrend: "+2%",
      metabolic: "2,380 kcal",
      metabolicTrend: "+2%",
      hydration: "2.1 L",
      hydrationTrend: "-3%"
    }
  };

  const currentStats = timeframeData[activeTimeframe] || timeframeData["30d"];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  const discoveries = [
    {
      id: "hrv",
      icon: <Heart size={22} className="text-rose-500" />,
      title: "Heart Rate Variability (HRV)",
      value: currentStats.hrv,
      status: "Optimal",
      statusColor: "text-emerald-700 bg-emerald-50 border-emerald-200",
      description: "Parasympathetic nervous system recovery is operating at high balance.",
      trend: currentStats.hrvTrend,
      details: "Your 7-day rolling HRV baseline shows steady improvement, indicating great autonomic nervous system adaptability and recovery capacity from high cognitive load.",
      target: "65 - 80 ms",
      recommendation: "Maintain zone 2 aerobic cardio twice a week to keep parasympathetic tone high."
    },
    {
      id: "sleep",
      icon: <Moon size={22} className="text-indigo-500" />,
      title: "Sleep Architecture",
      value: currentStats.sleep,
      status: "Restful",
      statusColor: "text-indigo-700 bg-indigo-50 border-indigo-200",
      description: "Deep sleep & REM cycles increased steadily over recent cycles.",
      trend: currentStats.sleepTrend,
      details: "Slow-wave restorative sleep (N3) averaged 1h 45m per night. Glymphatic brain clearance operates at optimal efficiency during these deep stages.",
      target: "7h 30m - 8h 30m",
      recommendation: "Keep ambient bedroom temperature around 18°C (65°F) for uninterrupted slow-wave cycles."
    },
    {
      id: "metabolic",
      icon: <Zap size={22} className="text-amber-500" />,
      title: "Metabolic Efficiency",
      value: currentStats.metabolic,
      status: "Active",
      statusColor: "text-amber-700 bg-amber-50 border-amber-200",
      description: "Active energy expenditure matches target baseline caloric turnover.",
      trend: currentStats.metabolicTrend,
      details: "Basal metabolic rate is supported by steady lean muscular activation. Postprandial glucose stability remains smoothly regulated.",
      target: "2,200 - 2,700 kcal",
      recommendation: "Consume 25-30g of protein within 45 minutes after physical exertion."
    },
    {
      id: "hydration",
      icon: <Droplet size={22} className="text-sky-500" />,
      title: "Cellular Hydration",
      value: currentStats.hydration,
      status: "Suboptimal",
      statusColor: "text-amber-700 bg-amber-50 border-amber-200",
      description: "Fluid balance index slightly under recommended daily target.",
      trend: currentStats.hydrationTrend,
      details: "Plasma volume markers suggest mild afternoon dehydration spikes, which can impact cognitive focus and cellular electrolyte transport.",
      target: "2.5 L - 3.0 L daily",
      recommendation: "Add pinch of unrefined sea salt or electrolyte minerals to your morning water."
    }
  ];

  const recommendations = [
    {
      id: "r1",
      title: "Morning Sunlight Exposure",
      time: "Within 30 mins of waking",
      category: "Circadian Rhythm",
      icon: <Sun size={18} className="text-amber-500" />,
      detail: "Trigger cortisol awakening response and anchor melatonin production cycle for tonight."
    },
    {
      id: "r2",
      title: "Delay Caffeine by 90 Minutes",
      time: "Daily Habit",
      category: "Energy Management",
      icon: <Coffee size={18} className="text-amber-700" />,
      detail: "Allows adenosine to clear naturally, preventing mid-afternoon energy crashes."
    },
    {
      id: "r3",
      title: "Magnesium Glycinate Pre-Bed",
      time: "30 mins before sleep",
      category: "Recovery Supplement",
      icon: <Moon size={18} className="text-indigo-500" />,
      detail: "Supports GABA neurotransmitters and relaxes neuromuscular tension for deeper N3 sleep."
    }
  ];

  const toggleAction = (id) => {
    setCompletedActions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleGeneratePlan = () => {
    setGeneratingPlan(true);
    setTimeout(() => {
      setGeneratingPlan(false);
      setPlanGenerated(true);
    }, 1800);
  };

  return (
    <motion.div 
      className="space-y-8 max-w-7xl mx-auto pb-16"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      
      {/* Mesmerising Header Banner with Time-Range Selector */}
      <motion.div 
        variants={itemVariants}
        className="relative overflow-hidden rounded-[32px] olive-gradient p-8 md:p-10 shadow-[0_20px_50px_rgba(91,127,68,0.15)] text-gray-900"
      >
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-white/25 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-primary/20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4"></div>

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/40 backdrop-blur-md px-4 py-1.5 rounded-full text-primary text-xs font-bold uppercase tracking-wider mb-3 border border-white/50">
              <Sparkles size={14} className="text-primary animate-pulse" />
              Real-time Biomarker Intelligence
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
              Health Insights
            </h1>
            <p className="text-gray-600 text-sm md:text-base mt-1 font-medium max-w-xl">
              Multimodal synthesis of diagnostic reports, metabolic vitals, and lifestyle dynamics.
            </p>
          </div>

          {/* Timeframe Selector Pill */}
          <div className="flex bg-white/60 backdrop-blur-md p-1.5 rounded-2xl border border-white/60 shadow-sm shrink-0">
            {[
              { id: "7d", label: "7 Days" },
              { id: "30d", label: "30 Days" },
              { id: "90d", label: "90 Days" }
            ].map((tf) => (
              <button
                key={tf.id}
                onClick={() => setActiveTimeframe(tf.id)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  activeTimeframe === tf.id
                    ? "bg-primary text-white shadow-md shadow-primary/30"
                    : "text-gray-600 hover:text-gray-900 hover:bg-white/40"
                }`}
              >
                {tf.label}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Hero Vitality Score Ring & Quick Metrics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Vitality Score Arc Widget (4 Cols) */}
        <motion.div 
          variants={itemVariants}
          className="lg:col-span-4 glass-panel p-8 flex flex-col justify-between items-center text-center relative overflow-hidden group shadow-xl"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all"></div>
          
          <div className="w-full flex justify-between items-center mb-4">
            <span className="text-xs font-black text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
              <Activity size={14} className="text-primary" />
              Vitality Index
            </span>
            <span className="text-[10px] font-extrabold text-primary bg-primary/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
              {currentStats.scoreStatus}
            </span>
          </div>

          {/* Animated SVG Ring */}
          <div className="relative w-44 h-44 flex items-center justify-center my-4">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="50" fill="transparent" stroke="rgba(91,127,68,0.12)" strokeWidth="10" />
              <motion.circle 
                cx="60" cy="60" r="50" fill="transparent" stroke="#5B7F44" strokeWidth="10" 
                strokeLinecap="round"
                initial={{ strokeDasharray: "314.15", strokeDashoffset: "314.15" }}
                animate={{ strokeDashoffset: `${314.15 * (1 - currentStats.score / 100)}` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <motion.span 
                key={currentStats.score}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-4xl font-black text-gray-900 tracking-tight"
              >
                {currentStats.score}
              </motion.span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">Out of 100</span>
            </div>
          </div>

          <div className="w-full bg-white/60 p-4 rounded-2xl border border-gray-100/80 shadow-sm text-xs font-medium text-gray-600 leading-relaxed">
            Biomarkers operating in top <strong className="text-primary font-bold">5% percentile</strong> compared to historic cohort baseline.
          </div>
        </motion.div>

        {/* 4 Stat Metric Cards (8 Cols) */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
          {[
            { label: "Heart Rate Variability", value: currentStats.hrv, trend: currentStats.hrvTrend, status: "Optimal", icon: <Heart size={20} className="text-rose-500" />, bg: "bg-rose-50/50" },
            { label: "Restorative Sleep", value: currentStats.sleep, trend: currentStats.sleepTrend, status: "Restful", icon: <Moon size={20} className="text-indigo-500" />, bg: "bg-indigo-50/50" },
            { label: "Metabolic Turnover", value: currentStats.metabolic, trend: currentStats.metabolicTrend, status: "Active", icon: <Flame size={20} className="text-amber-500" />, bg: "bg-amber-50/50" },
            { label: "Hydration Balance", value: currentStats.hydration, trend: currentStats.hydrationTrend, status: "Attention", icon: <Droplet size={20} className="text-sky-500" />, bg: "bg-sky-50/50" }
          ].map((stat, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -4, scale: 1.01 }}
              className="glass-card p-6 flex flex-col justify-between group hover:shadow-xl hover:shadow-primary/5 transition-all relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform`}>
                  {stat.icon}
                </div>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${stat.trend.startsWith('+') ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}`}>
                  {stat.trend}
                </span>
              </div>

              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">{stat.label}</p>
                <h3 className="text-3xl font-black text-gray-900 tracking-tight">{stat.value}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Main Discoveries & Action Plan Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (8 Cols): Interactive Key Discoveries */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex justify-between items-center px-2">
            <h3 className="text-xl font-black text-gray-900 flex items-center gap-2.5">
              <Brain size={22} className="text-primary" />
              Decoded Discoveries
            </h3>
            <span className="text-xs font-bold text-gray-400">Click card for deep-dive clinical analysis</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {discoveries.map((discovery) => (
              <motion.div 
                key={discovery.id}
                variants={itemVariants}
                whileHover={{ y: -4, scale: 1.02 }}
                onClick={() => setSelectedDiscovery(discovery)}
                className="glass-card p-6 rounded-3xl cursor-pointer group hover:shadow-2xl hover:shadow-primary/10 transition-all border border-white/60 relative overflow-hidden flex flex-col justify-between"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                    {discovery.icon}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${discovery.statusColor}`}>
                    {discovery.status}
                  </span>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-sm text-gray-500">{discovery.title}</h4>
                  <p className="text-2xl font-black text-gray-900">{discovery.value}</p>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium line-clamp-2">
                    {discovery.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-primary group-hover:text-secondary">
                  <span>Inspect Deep-Dive</span>
                  <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column (4 Cols): Interactive Action Plan & AI Protocol Generator */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="text-xl font-black text-gray-900 flex items-center gap-2.5 px-2">
            <Flame size={22} className="text-primary" />
            Action Plan
          </h3>

          <div className="glass-panel p-6 space-y-4 shadow-lg">
            {recommendations.map((rec) => {
              const isDone = completedActions[rec.id];
              return (
                <div 
                  key={rec.id}
                  onClick={() => toggleAction(rec.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                    isDone 
                      ? "bg-emerald-50/60 border-emerald-200 text-gray-400 line-through" 
                      : "bg-white/70 border-gray-100 hover:border-primary/40 hover:bg-white text-gray-900"
                  }`}
                >
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    isDone ? "bg-emerald-500 text-white" : "border-2 border-gray-300 text-transparent"
                  }`}>
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold leading-tight mb-1">{rec.title}</h4>
                    <p className="text-[11px] text-gray-500 leading-relaxed font-medium">{rec.detail}</p>
                    <span className="inline-block text-[10px] font-extrabold text-primary bg-primary/10 px-2 py-0.5 rounded-full mt-2 uppercase tracking-wider">
                      {rec.time}
                    </span>
                  </div>
                </div>
              );
            })}

            <button 
              onClick={handleGeneratePlan}
              disabled={generatingPlan}
              className="w-full mt-4 bg-primary hover:bg-secondary text-white font-bold py-3.5 rounded-2xl text-xs transition shadow-md shadow-primary/25 disabled:opacity-50 flex justify-center items-center gap-2 cursor-pointer"
            >
              {generatingPlan ? (
                <>
                  <RefreshCw size={16} className="animate-spin" />
                  <span>Synthesizing AI Clinical Protocol...</span>
                </>
              ) : planGenerated ? (
                <>
                  <CheckCircle2 size={16} />
                  <span>Protocol Updated Successfully!</span>
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  <span>Generate Custom AI Protocol</span>
                </>
              )}
            </button>
          </div>

          {/* Sync Wearables Card */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-3xl text-white shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Watch size={20} className="text-primary" />
                <h4 className="font-bold text-sm">Wearable Sync</h4>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Active telemetry connected with Apple HealthKit & Oura Ring API v2.
            </p>
          </div>
        </div>

      </div>

      {/* Interactive Deep-Dive Modal */}
      <AnimatePresence>
        {selectedDiscovery && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-md"
            onClick={() => setSelectedDiscovery(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 max-w-xl w-full shadow-2xl space-y-6 relative overflow-hidden"
            >
              <button 
                onClick={() => setSelectedDiscovery(null)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition cursor-pointer"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-4 border-b border-gray-100 pb-4">
                <div className="w-14 h-14 rounded-2xl bg-soft-bg flex items-center justify-center text-primary">
                  {selectedDiscovery.icon}
                </div>
                <div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${selectedDiscovery.statusColor}`}>
                    {selectedDiscovery.status}
                  </span>
                  <h3 className="text-2xl font-black text-gray-900 mt-1">{selectedDiscovery.title}</h3>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Current Reading</p>
                  <p className="text-3xl font-black text-gray-900 mt-0.5">{selectedDiscovery.value}</p>
                </div>

                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 text-xs text-gray-700 leading-relaxed font-medium space-y-2">
                  <p className="font-bold text-gray-900">Clinical Narrative:</p>
                  <p>{selectedDiscovery.details}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10">
                    <p className="text-[10px] font-bold text-primary uppercase tracking-wider">Clinical Reference Target</p>
                    <p className="text-sm font-bold text-gray-900 mt-1">{selectedDiscovery.target}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
                    <p className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider">Relative Delta</p>
                    <p className="text-sm font-bold text-emerald-700 mt-1">{selectedDiscovery.trend} vs baseline</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-100 text-xs text-amber-900 font-medium">
                  <strong className="block mb-1 text-amber-950 font-bold">Actionable Optimization Tip:</strong>
                  {selectedDiscovery.recommendation}
                </div>
              </div>

              <button
                onClick={() => setSelectedDiscovery(null)}
                className="w-full bg-primary hover:bg-secondary text-white py-3.5 rounded-xl font-bold transition text-xs shadow-md cursor-pointer"
              >
                Close Deep-Dive Inspection
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}

export default HealthInsights;