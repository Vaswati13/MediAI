import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { 
  Brain, 
  HeartPulse, 
  Apple, 
  Activity, 
  ShieldAlert, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  CalendarDays,
  Printer,
  Copy,
  Check,
  Sparkles,
  FileText,
  Stethoscope,
  Bookmark,
  Layers,
  Sparkle,
  FileSpreadsheet
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function AIAnalysis() {
  const location = useLocation();
  const navigate = useNavigate();
  const analysis = location.state?.analysis;

  const [copied, setCopied] = useState(false);
  const [copiedSentenceIdx, setCopiedSentenceIdx] = useState(null);

  if (!analysis) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card max-w-xl w-full p-10 text-center space-y-6 border border-primary/20 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
          <div className="w-20 h-20 bg-soft-bg rounded-3xl mx-auto flex items-center justify-center text-primary shadow-inner">
            <Brain size={40} className="animate-pulse" />
          </div>

          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">
              AI Decoded Readouts
            </h1>
            <p className="text-gray-500 mt-2 text-sm leading-relaxed">
              No report analysis payload detected in current session. Select an uploaded medical document from your records to run real-time multimodal clinical decoding.
            </p>
          </div>

          <div className="flex gap-4 pt-2">
            <button
              onClick={() => navigate("/reports")}
              className="flex-1 bg-primary hover:bg-secondary text-white py-3.5 rounded-2xl font-bold transition shadow-lg shadow-primary/20 text-sm cursor-pointer"
            >
              Go to Reports
            </button>
            <button
              onClick={() => navigate("/upload")}
              className="flex-1 bg-white border border-gray-200 text-gray-700 py-3.5 rounded-2xl font-bold hover:bg-soft-bg transition text-sm cursor-pointer"
            >
              Upload Report
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Parse data safely
  let data = {
    summary: "",
    health_score: null,
    risks: [],
    diet: [],
    lifestyle: [],
    follow_up: ""
  };

  if (typeof analysis === "object") {
    data = { ...data, ...analysis };
  } else if (typeof analysis === "string") {
    try {
      const parsed = JSON.parse(analysis);
      data = { ...data, ...parsed };
    } catch (e) {
      data.summary = analysis;
      data.health_score = null;
    }
  }

  // Extract clean sentences from summary string ensuring complete sentence card fitting
  const getSentences = (text) => {
    if (!text) return [];
    
    // Strip markdown characters
    const cleanText = text.replace(/[*_#`]/g, "").trim();

    // Split by line breaks first
    const lines = cleanText
      .split(/\n+/)
      .map(line => line.replace(/^[0-9]+[\.\)]\s*/, "").replace(/^[-•*]\s*/, "").trim())
      .filter(line => line.length > 5);

    if (lines.length > 1) {
      return lines;
    }

    // Otherwise split by sentence-ending punctuation (.!?)
    const sentences = cleanText
      .split(/(?<=[.!?])\s+/)
      .map(s => s.replace(/^[0-9]+[\.\)]\s*/, "").replace(/^[-•*]\s*/, "").trim())
      .filter(s => s.length > 5);

    return sentences.length > 0 ? sentences : [cleanText];
  };

  const summarySentences = getSentences(data.summary);
  const sentenceCount = summarySentences.length;

  const getScoreColor = (score) => {
    if (score >= 85) return { text: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-200", status: "Optimal" };
    if (score >= 70) return { text: "text-amber-700", bg: "bg-amber-50", border: "border-amber-200", status: "Moderate Caution" };
    return { text: "text-rose-700", bg: "bg-rose-50", border: "border-rose-200", status: "Attention Needed" };
  };

  const scoreDetails = data.health_score !== null ? getScoreColor(data.health_score) : null;

  const handleCopyAll = () => {
    const fullText = `AI Decoded Health Readout:\n\nSummary:\n${data.summary}\n\nHealth Score: ${data.health_score || 'N/A'}\nRisks:\n${data.risks?.join('\n')}\nFollow up:\n${data.follow_up}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopySentence = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedSentenceIdx(idx);
    setTimeout(() => setCopiedSentenceIdx(null), 2000);
  };

  const getBadgeTag = (idx) => {
    const tags = ["Primary Observation", "Diagnostic Finding", "Clinical Assessment", "Action Plan Directive", "Medical Note"];
    return tags[idx % tags.length];
  };

  const getThemeAccent = (idx) => {
    const accents = [
      { border: "border-l-primary", badgeBg: "bg-primary/10 text-primary border-primary/20", icon: "🩺" },
      { border: "border-l-sky-500", badgeBg: "bg-sky-50 text-sky-700 border-sky-200", icon: "📊" },
      { border: "border-l-emerald-500", badgeBg: "bg-emerald-50 text-emerald-700 border-emerald-200", icon: "🌱" },
      { border: "border-l-amber-500", badgeBg: "bg-amber-50 text-amber-700 border-amber-200", icon: "⚡" }
    ];
    return accents[idx % accents.length];
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 max-w-7xl mx-auto pb-16"
    >
      
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-[32px] olive-gradient p-8 md:p-10 shadow-[0_20px_50px_rgba(91,127,68,0.15)] text-gray-900">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 animate-pulse-slow"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/40 backdrop-blur-md px-4 py-1.5 rounded-full text-primary text-xs font-bold uppercase tracking-wider mb-3 border border-white/50">
              <Sparkles size={14} className="text-primary animate-pulse" />
              Multimodal Clinical Readout
            </div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-gray-900">
              AI Decoded Report Breakdown
            </h1>
            <p className="text-gray-600 text-sm md:text-base mt-1 max-w-2xl font-medium">
              Diagnostic findings mapped into clear sentence readouts, risk metrics, and personalized wellness plans.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleCopyAll}
              className="bg-white/80 hover:bg-white text-gray-800 px-4 py-2.5 rounded-2xl font-bold text-xs border border-white/60 shadow-sm transition flex items-center gap-2 cursor-pointer"
            >
              {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
              <span>{copied ? "Copied!" : "Copy Summary"}</span>
            </button>
            <button
              onClick={() => window.print()}
              className="bg-primary hover:bg-secondary text-white px-5 py-2.5 rounded-2xl font-bold text-xs shadow-md shadow-primary/20 transition flex items-center gap-2 cursor-pointer"
            >
              <Printer size={16} />
              <span>Print PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Responsive Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Primary Column (8 Cols): Executive Summary & Identified Risks */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Executive Summary Card - Sentence-based Layout fitting all sentences */}
          <div className="glass-panel p-8 relative overflow-hidden group">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-6 border-b border-gray-100/80 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center shadow-sm">
                  <HeartPulse size={24} />
                </div>
                <div>
                  <h2 className="font-bold text-xl text-gray-900">AI Decoded Readouts</h2>
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    {sentenceCount > 0 ? `${sentenceCount} Decoded Sentence Readouts` : 'Decoded Readout'}
                  </span>
                </div>
              </div>

              {data.health_score !== null && scoreDetails && (
                <div className={`flex items-center gap-3 px-4 py-2 rounded-2xl border ${scoreDetails.bg} ${scoreDetails.border}`}>
                  <span className={`text-2xl font-black ${scoreDetails.text}`}>
                    {data.health_score}%
                  </span>
                  <div className="text-left">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Health Index</p>
                    <p className={`text-xs font-bold ${scoreDetails.text}`}>{scoreDetails.status}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Sentence Readouts Container - Every sentence fits in its own clean card */}
            <div className="space-y-4">
              {summarySentences.map((sentence, idx) => {
                const theme = getThemeAccent(idx);
                const tag = getBadgeTag(idx);

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    whileHover={{ y: -2 }}
                    className={`w-full bg-white/95 border-t border-r border-b border-gray-100 border-l-4 ${theme.border} hover:border-primary/40 rounded-2xl p-5 md:p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between`}
                  >
                    <div className="flex items-center justify-between gap-4 mb-3 border-b border-gray-100/60 pb-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-xl bg-primary/10 text-primary font-black text-xs flex items-center justify-center shrink-0">
                          #{idx + 1}
                        </span>
                        <span className={`text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider border flex items-center gap-1.5 ${theme.badgeBg}`}>
                          <span>{theme.icon}</span>
                          <span>{tag}</span>
                        </span>
                      </div>

                      <button
                        onClick={() => handleCopySentence(sentence, idx)}
                        className="text-gray-400 hover:text-primary p-1.5 rounded-lg hover:bg-gray-100 transition cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
                        title="Copy Sentence"
                      >
                        {copiedSentenceIdx === idx ? (
                          <>
                            <Check size={14} className="text-emerald-600" />
                            <span className="text-emerald-600 text-[11px]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={14} />
                            <span className="text-gray-400 text-[11px]">Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Sentence Content - Full width, word wrap, no truncation */}
                    <p className="text-gray-800 leading-relaxed font-semibold break-words whitespace-normal text-sm md:text-base">
                      {sentence}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Identified Risks & Out-of-Range Markers */}
          <div className="glass-panel p-8 relative">
            <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-600 flex items-center justify-center shadow-sm">
                  <ShieldAlert size={24} />
                </div>
                <div>
                  <h2 className="font-bold text-xl text-gray-900">Identified Risks & Markers</h2>
                  <p className="text-xs font-semibold text-gray-400">Out-of-range clinical indices</p>
                </div>
              </div>

              <span className={`px-3 py-1 rounded-full text-xs font-bold ${data.risks?.length > 0 ? "bg-rose-50 text-rose-700 border border-rose-200" : "bg-emerald-50 text-emerald-700 border border-emerald-200"}`}>
                {data.risks?.length || 0} Flagged
              </span>
            </div>

            {data.risks && data.risks.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.risks.map((risk, index) => (
                  <motion.div 
                    key={index}
                    whileHover={{ y: -2 }}
                    className="p-4 rounded-2xl bg-rose-50/40 border border-rose-100 flex items-start gap-3 shadow-sm hover:shadow-md transition"
                  >
                    <AlertTriangle className="text-rose-500 shrink-0 mt-0.5" size={18} />
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-rose-950 uppercase tracking-wider">Marker Risk #{index + 1}</p>
                      <p className="text-xs text-rose-900 font-semibold leading-relaxed break-words">{risk}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-3 bg-emerald-50/60 border border-emerald-100 rounded-2xl p-5">
                <CheckCircle className="text-emerald-600 shrink-0" size={22} />
                <div>
                  <h4 className="font-bold text-emerald-900 text-sm">All Primary Markers Normal</h4>
                  <p className="text-xs text-emerald-700 font-medium mt-0.5">No abnormal parameters or clinical risk flags detected in this report.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Secondary Column (4 Cols): Fit cards for Diet, Lifestyle, Follow-up */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Dietary Suggestions Card */}
          <div className="glass-card p-6 flex flex-col justify-between">
            <h2 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2.5 border-b border-gray-100 pb-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Apple size={18} />
              </div>
              Dietary Protocol
            </h2>

            {data.diet && data.diet.length > 0 ? (
              <ul className="space-y-3">
                {data.diet.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-700 bg-white/50 p-3 rounded-xl border border-gray-100">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span className="font-medium leading-relaxed break-words">{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-xs text-gray-500 font-medium space-y-2 p-3 bg-white/40 rounded-xl">
                <p>• Follow balanced Mediterranean nutritional guidelines.</p>
                <p>• Maintain optimal daily fluid hydration (2.5L+).</p>
              </div>
            )}
          </div>

          {/* Lifestyle & Exercise Card */}
          <div className="glass-card p-6 flex flex-col justify-between">
            <h2 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2.5 border-b border-gray-100 pb-3">
              <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                <Activity size={18} />
              </div>
              Lifestyle & Physical Regimen
            </h2>

            {data.lifestyle && data.lifestyle.length > 0 ? (
              <ul className="space-y-3">
                {data.lifestyle.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-700 bg-white/50 p-3 rounded-xl border border-gray-100">
                    <span className="w-5 h-5 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      ★
                    </span>
                    <span className="font-medium leading-relaxed break-words">{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-xs text-gray-500 font-medium space-y-2 p-3 bg-white/40 rounded-xl">
                <p>• Engage in 30 minutes of moderate aerobic activity daily.</p>
                <p>• Maintain consistent 7-8 hours night sleep schedule.</p>
              </div>
            )}
          </div>

          {/* Follow-up & Monitoring Card */}
          <div className="glass-card p-6 border-purple-100">
            <h2 className="font-bold text-lg text-purple-950 mb-3 flex items-center gap-2.5 border-b border-purple-100 pb-3">
              <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <Clock size={18} />
              </div>
              Clinical Follow-up Advice
            </h2>
            
            <div className="bg-purple-50/50 border border-purple-100 rounded-2xl p-4 flex gap-3 items-start">
              <CalendarDays className="text-purple-600 shrink-0 mt-0.5" size={20} />
              <p className="text-purple-950 text-xs leading-relaxed font-semibold break-words">
                {data.follow_up || "Consult a healthcare professional for standard periodic checkups and diagnostic reviews."}
              </p>
            </div>
          </div>

        </div>

      </div>

    </motion.div>
  );
}

export default AIAnalysis;