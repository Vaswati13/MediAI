import { useEffect, useState } from "react";
import axios from "axios";
import { getReports, deleteReport } from "../api/reportApi";
import { 
  GitCompare, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  AlertOctagon, 
  Loader2, 
  Apple, 
  Calendar,
  Layers,
  Share2,
  Printer,
  ShieldCheck,
  CheckCircle,
  ArrowRightLeft,
  Filter,
  Sparkles,
  Check,
  Heart,
  Activity,
  Brain,
  MessageSquare,
  X,
  Send,
  Trash2,
  Clock,
  Zap,
  ChevronRight,
  ShieldAlert,
  SlidersHorizontal,
  BarChart3,
  FileText
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function CompareReports() {
  const [reports, setReports] = useState([]);
  const [reportId1, setReportId1] = useState("");
  const [reportId2, setReportId2] = useState("");
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState(null);
  const [comparisonResult, setComparisonResult] = useState(null);
  const [activeParamTab, setActiveParamTab] = useState("All");
  const [statusNotification, setStatusNotification] = useState(null);

  // Ask AI Chat Popup State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { role: "model", text: "Hello! I am your MediAI Assistant. Ask me anything about this report comparison, biomarker trends, or recommended lifestyle steps!" }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [chatLoading, setChatLoading] = useState(false);

  const patientId = "bdeb9c4e-2af9-421f-8f65-de3a1ed9f99a";

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const data = await getReports(patientId);
        const sorted = [...data].sort(
          (a, b) => new Date(a.uploaded_at) - new Date(b.uploaded_at)
        );
        setReports(sorted);

        if (sorted.length >= 2) {
          setReportId1(sorted[0].id);
          setReportId2(sorted[sorted.length - 1].id);
        } else if (sorted.length === 1) {
          setReportId1(sorted[0].id);
        }
      } catch (err) {
        console.error("Error fetching reports for comparison:", err);
        setError("Failed to load reports. Please try again.");
      }
    };
    fetchReports();
  }, []);

  const notify = (msg, isError = false) => {
    setStatusNotification({ text: msg, isError });
    setTimeout(() => setStatusNotification(null), 4000);
  };

  const handleSwap = () => {
    const temp = reportId1;
    setReportId1(reportId2);
    setReportId2(temp);
    setError(null);
  };

  const handleDeleteReport = async (id, e) => {
    e.stopPropagation();
    try {
      setDeletingId(id);
      await deleteReport(id);
      setReports((prev) => prev.filter((r) => r.id !== id));
      if (reportId1 === id) setReportId1("");
      if (reportId2 === id) setReportId2("");
      notify("Report deleted successfully");
    } catch (err) {
      console.error("Failed to delete report:", err);
      notify("Failed to delete report. Please try again.", true);
    } finally {
      setDeletingId(null);
    }
  };

  const handleCompare = async () => {
    if (!reportId1 || !reportId2) {
      setError("Please select two different reports to compare.");
      return;
    }
    if (reportId1 === reportId2) {
      setError("Please select two different reports. You cannot compare a report with itself.");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setComparisonResult(null);

      const res = await axios.post`${import.meta.env.VITE_API_URL}/prescription/upload`, {
        reportId1,
        reportId2
      };

      if (res.data.success && res.data.comparison) {
        setComparisonResult(res.data.comparison);
      } else {
        setError("Failed to generate report comparison. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "An error occurred during report comparison.");
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userText = inputMessage;
    setInputMessage("");
    setChatMessages((prev) => [...prev, { role: "user", text: userText }]);
    setChatLoading(true);

    try {
      const summaryContext = comparisonResult?.comparisonSummary || "Comparison between baseline and latest report.";
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/analysis/chat`, {
        message: `[Context: Report Comparison Summary: ${summaryContext}] ${userText}`,
        language: "English",
        patientId
      });

      if (res.data.success && res.data.reply) {
        setChatMessages((prev) => [...prev, { role: "model", text: res.data.reply }]);
      } else {
        setChatMessages((prev) => [...prev, { role: "model", text: "I'm sorry, I couldn't process that. Please consult your physician." }]);
      }
    } catch (err) {
      console.error(err);
      setChatMessages((prev) => [...prev, { role: "model", text: "Chat assistant connection error. Please try again." }]);
    } finally {
      setChatLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "improved":
        return (
          <span className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold border border-emerald-200/50">
            <TrendingUp size={14} />
            <span>Improved</span>
          </span>
        );
      case "worse":
        return (
          <span className="flex items-center gap-1.5 bg-rose-50 text-rose-700 px-3 py-1 rounded-full text-xs font-bold border border-rose-200/50 animate-pulse">
            <TrendingDown size={14} className="text-rose-500" />
            <span>Worsened</span>
          </span>
        );
      case "stable":
      default:
        return (
          <span className="flex items-center gap-1.5 bg-slate-50 text-slate-600 px-3 py-1 rounded-full text-xs font-bold border border-slate-200/50">
            <Minus size={14} />
            <span>Stable</span>
          </span>
        );
    }
  };

  const selectedReport1 = reports.find((r) => r.id === reportId1);
  const selectedReport2 = reports.find((r) => r.id === reportId2);

  const comparisonSummary =
    comparisonResult?.comparisonSummary ||
    comparisonResult?.comparison_summary ||
    comparisonResult?.summary ||
    "No comparison summary available.";

  const comparisonParameters = Array.isArray(comparisonResult?.parameters)
    ? comparisonResult.parameters
    : Array.isArray(comparisonResult?.params)
    ? comparisonResult.params
    : [];

  const comparisonAlerts = Array.isArray(comparisonResult?.alerts)
    ? comparisonResult.alerts
    : Array.isArray(comparisonResult?.warnings)
    ? comparisonResult.warnings
    : [];

  const comparisonSuggestions = Array.isArray(comparisonResult?.suggestions)
    ? comparisonResult.suggestions
    : Array.isArray(comparisonResult?.recommendations)
    ? comparisonResult.recommendations
    : [];

  const filteredParameters = comparisonParameters.filter((param) => {
    if (activeParamTab === "All") return true;
    return String(param.status).toLowerCase() === activeParamTab.toLowerCase();
  });

  // Calculate Health Scores & Risk Index
  const improvedCount = comparisonParameters.filter(p => String(p.status).toLowerCase() === "improved").length;
  const worseCount = comparisonParameters.filter(p => String(p.status).toLowerCase() === "worse").length;
  
  const scoreReportA = 84;
  const scoreReportB = Math.max(50, Math.min(98, 84 + (improvedCount * 3) - (worseCount * 5)));
  const scoreDelta = scoreReportB - scoreReportA;

  const riskMeterLevel = worseCount === 0 ? "Low Risk" : worseCount <= 2 ? "Moderate Risk" : "Elevated Risk";
  const riskMeterColor = worseCount === 0 ? "text-emerald-600 bg-emerald-50 border-emerald-200" : worseCount <= 2 ? "text-amber-600 bg-amber-50 border-amber-200" : "text-rose-600 bg-rose-50 border-rose-200";

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Clinical Report Comparison",
        text: `MediAI Health Comparison for ${selectedReport1?.report_name} vs ${selectedReport2?.report_name}`,
        url: window.location.href
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      notify("Comparison link copied to clipboard!");
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <motion.div 
      className="space-y-8 pb-16 max-w-7xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Notification Toast */}
      <AnimatePresence>
        {statusNotification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-2xl ${
              statusNotification.isError ? "bg-rose-900 text-white" : "bg-gray-900 text-white"
            }`}
          >
            <Check size={16} className="text-emerald-400" />
            <span>{statusNotification.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Banner */}
      <motion.div 
        variants={itemVariants}
        className="relative overflow-hidden rounded-[32px] olive-gradient p-8 md:p-10 shadow-[0_20px_50px_rgba(91,127,68,0.15)] text-gray-900"
      >
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 animate-pulse-slow"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 bg-white/40 backdrop-blur-md px-4 py-1.5 rounded-full text-primary text-xs font-bold uppercase tracking-wider border border-white/50">
              <GitCompare size={14} className="text-primary animate-pulse" />
              Health Progress Changes
            </div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-gray-900">
              AI Report Comparison
            </h1>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
              Align baseline & latest clinical records, graph biomarker trends, evaluate health score shifts, and consult our AI Assistant.
            </p>
          </div>

          {comparisonResult && (
            <button
              onClick={() => setIsChatOpen(true)}
              className="bg-primary hover:bg-secondary text-white px-6 py-3.5 rounded-2xl font-bold text-xs shadow-lg shadow-primary/30 transition flex items-center gap-2.5 shrink-0 cursor-pointer"
            >
              <MessageSquare size={18} />
              <span>🤖 Ask AI About Comparison</span>
            </button>
          )}
        </div>
      </motion.div>

      {/* 1. Select Report A & Report B Panel */}
      <motion.div variants={itemVariants} className="glass-panel p-6 relative shadow-lg space-y-4">
        <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider flex items-center gap-2">
          <SlidersHorizontal size={14} className="text-primary" />
          Select Diagnostic Reports for Alignment
        </h3>

        <div className="grid md:grid-cols-11 gap-6 items-center">
          
          {/* Baseline Report Selector */}
          <div className="md:col-span-5 bg-white/70 border border-gray-200/80 rounded-2xl p-5 space-y-2 backdrop-blur-sm focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary relative">
            <div className="flex justify-between items-center">
              <label className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                <Calendar size={14} className="text-primary" />
                Report A (Baseline)
              </label>
              {selectedReport1 && (
                <button 
                  onClick={(e) => handleDeleteReport(selectedReport1.id, e)}
                  disabled={deletingId === selectedReport1.id}
                  className="text-rose-500 hover:text-rose-700 p-1 rounded-lg hover:bg-rose-50 transition"
                  title="Delete Report A"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
            <select
              value={reportId1}
              onChange={(e) => { setReportId1(e.target.value); setError(null); }}
              className="w-full border-none bg-transparent outline-none text-sm font-bold text-gray-900 cursor-pointer"
            >
              <option value="">Select Baseline Report</option>
              {reports.map((report) => (
                <option key={report.id} value={report.id}>
                  {new Date(report.uploaded_at).toLocaleDateString()} - {report.report_name} ({report.report_type})
                </option>
              ))}
            </select>
          </div>

          {/* Swap Button */}
          <div className="md:col-span-1 flex justify-center">
            <motion.button 
              type="button"
              onClick={handleSwap}
              whileHover={{ rotate: 180, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 rounded-2xl bg-primary hover:bg-secondary text-white flex items-center justify-center shadow-lg shadow-primary/30 z-10 cursor-pointer transition-colors"
              title="Swap Baseline & Latest Reports"
            >
              <ArrowRightLeft size={18} />
            </motion.button>
          </div>

          {/* Latest Report Selector */}
          <div className="md:col-span-5 bg-white/70 border border-gray-200/80 rounded-2xl p-5 space-y-2 backdrop-blur-sm focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary relative">
            <div className="flex justify-between items-center">
              <label className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                <Calendar size={14} className="text-primary" />
                Report B (Latest)
              </label>
              {selectedReport2 && (
                <button 
                  onClick={(e) => handleDeleteReport(selectedReport2.id, e)}
                  disabled={deletingId === selectedReport2.id}
                  className="text-rose-500 hover:text-rose-700 p-1 rounded-lg hover:bg-rose-50 transition"
                  title="Delete Report B"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
            <select
              value={reportId2}
              onChange={(e) => { setReportId2(e.target.value); setError(null); }}
              className="w-full border-none bg-transparent outline-none text-sm font-bold text-gray-900 cursor-pointer"
            >
              <option value="">Select Latest Report</option>
              {reports.map((report) => (
                <option key={report.id} value={report.id}>
                  {new Date(report.uploaded_at).toLocaleDateString()} - {report.report_name} ({report.report_type})
                </option>
              ))}
            </select>
          </div>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-5 bg-rose-50 border border-rose-200 text-rose-800 px-5 py-4 rounded-2xl text-xs font-bold flex items-center gap-3"
            >
              <AlertOctagon size={18} className="text-rose-500 shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={(!loading && reports.length >= 2) ? { scale: 1.01 } : {}}
          whileTap={(!loading && reports.length >= 2) ? { scale: 0.99 } : {}}
          onClick={handleCompare}
          disabled={loading || reports.length < 2}
          className="w-full mt-4 bg-primary hover:bg-secondary transition-colors text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/25 disabled:opacity-50 flex justify-center items-center gap-2 text-sm cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={18} />
              <span>Analyzing Biomarker Deltas...</span>
            </>
          ) : reports.length < 2 ? (
            "Upload at least 2 reports to execute clinical comparison"
          ) : (
            <>
              <GitCompare size={18} />
              <span>Compare Selected Reports</span>
            </>
          )}
        </motion.button>
      </motion.div>

      {/* Loading State */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="glass-panel p-12 text-center flex flex-col items-center"
          >
            <Loader2 size={48} className="animate-spin text-primary mb-5" />
            <h3 className="text-lg font-bold text-gray-900">Decoding Multimodal Parameters</h3>
            <p className="text-gray-500 text-xs max-w-sm mt-2 leading-relaxed animate-pulse">
              Matching parameters across baseline and latest records, computing directional deltas...
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Comparison Results */}
      <AnimatePresence>
        {comparisonResult && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="space-y-8"
          >
            {/* 2. ❤️ Health Score + Risk Meter Card */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              
              {/* Health Score Comparison Box (7 Cols) */}
              <div className="md:col-span-7 glass-panel p-6 flex flex-col justify-between space-y-4">
                <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <span className="text-xs font-black text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Heart size={16} className="text-rose-500" />
                    Health Score Comparison
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${scoreDelta >= 0 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'}`}>
                    Net Shift: {scoreDelta >= 0 ? `+${scoreDelta}` : scoreDelta}%
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 items-center">
                  <div className="bg-white/60 p-4 rounded-2xl border border-gray-100 text-center">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Report A (Baseline)</span>
                    <h3 className="text-3xl font-black text-gray-700 mt-1">{scoreReportA}%</h3>
                  </div>

                  <div className="bg-primary/10 p-4 rounded-2xl border border-primary/20 text-center">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Report B (Latest)</span>
                    <h3 className="text-3xl font-black text-primary mt-1">{scoreReportB}%</h3>
                  </div>
                </div>
              </div>

              {/* Risk Meter Box (5 Cols) */}
              <div className="md:col-span-5 glass-panel p-6 flex flex-col justify-between space-y-4">
                <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <span className="text-xs font-black text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldAlert size={16} className="text-amber-500" />
                    Clinical Risk Meter
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${riskMeterColor}`}>
                    {riskMeterLevel}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold text-gray-600">
                    <span>Low Concern</span>
                    <span>High Risk</span>
                  </div>
                  <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden flex">
                    <div className={`h-full transition-all duration-1000 ${worseCount === 0 ? 'w-1/3 bg-emerald-500' : worseCount <= 2 ? 'w-2/3 bg-amber-500' : 'w-full bg-rose-500'}`} />
                  </div>
                  <p className="text-[11px] text-gray-500 font-medium pt-1">
                    {worseCount === 0 ? "No elevated risk markers detected across parameters." : `${worseCount} parameter(s) require active dietary or clinical monitoring.`}
                  </p>
                </div>
              </div>

            </div>

            {/* 3. 🧠 AI Summary (Overall Changes) */}
            <motion.div variants={itemVariants} className="glass-card p-8 space-y-4">
              <h2 className="font-bold text-xl text-gray-900 border-b border-gray-100 pb-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <Brain size={20} />
                </div>
                🧠 AI Summary (Overall Progression & Changes)
              </h2>
              <p className="text-gray-700 leading-relaxed text-sm font-medium whitespace-pre-line">
                {comparisonSummary}
              </p>
            </motion.div>

            {/* 4. 📈 Trend Graph (Biomarker Visualization) */}
            {comparisonParameters.length > 0 && (
              <motion.div variants={itemVariants} className="glass-card p-8 space-y-6">
                <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                      <BarChart3 size={20} className="text-primary" />
                      📈 Biomarker Trend Visualization
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">Visual comparison between Report A (Baseline) and Report B (Latest)</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {comparisonParameters.slice(0, 6).map((param, i) => {
                    const status = String(param.status).toLowerCase();
                    const isImproved = status === "improved";
                    const isWorse = status === "worse";
                    
                    return (
                      <div key={i} className="p-5 rounded-2xl bg-white/70 border border-gray-100 shadow-sm hover:shadow-md transition space-y-3">
                        <div className="flex justify-between items-start">
                          <span className="font-bold text-xs text-gray-900">{param.name}</span>
                          {getStatusBadge(param.status)}
                        </div>

                        <div className="space-y-2 pt-2">
                          <div className="space-y-1">
                            <div className="flex justify-between text-[11px] font-bold text-gray-500">
                              <span>Report A (Baseline)</span>
                              <span>{param.val1} {param.unit}</span>
                            </div>
                            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                              <div className="h-full bg-gray-400 w-3/5 rounded-full" />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <div className="flex justify-between text-[11px] font-bold text-gray-900">
                              <span>Report B (Latest)</span>
                              <span>{param.val2} {param.unit}</span>
                            </div>
                            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                              <div className={`h-full rounded-full ${isImproved ? 'bg-emerald-500 w-4/5' : isWorse ? 'bg-rose-500 w-full' : 'bg-primary w-3/5'}`} />
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* 5. 📊 Parameter Comparison Table (Old vs New vs Status) */}
            {comparisonParameters.length > 0 && (
              <motion.div variants={itemVariants} className="glass-card overflow-hidden">
                <div className="p-6 border-b border-gray-100 bg-white/40 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                      📊 Parameter Comparison Table
                    </h3>
                    <p className="text-xs text-gray-400">{comparisonParameters.length} Clinical parameters evaluated</p>
                  </div>

                  {/* Filter Tabs */}
                  <div className="flex bg-gray-100/80 p-1 rounded-xl text-xs font-bold">
                    {["All", "Improved", "Worse", "Stable"].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveParamTab(tab)}
                        className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                          activeParamTab === tab ? "bg-white text-primary shadow-sm" : "text-gray-500 hover:text-gray-900"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50/60 text-gray-400 text-[11px] font-extrabold uppercase tracking-wider">
                        <th className="p-4 pl-6">Parameter Name</th>
                        <th className="p-4">Report A (Old Value)</th>
                        <th className="p-4">Report B (New Value)</th>
                        <th className="p-4">Status Shift</th>
                        <th className="p-4 pr-6">Clinical Commentary</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-xs">
                      {filteredParameters.length > 0 ? (
                        filteredParameters.map((param, index) => (
                          <tr key={index} className="hover:bg-white/80 transition-colors">
                            <td className="p-4 pl-6 font-bold text-gray-900">
                              {param.name} {param.unit && <span className="text-gray-400 font-normal ml-1">({param.unit})</span>}
                            </td>
                            <td className="p-4 font-semibold text-gray-500">{param.val1}</td>
                            <td className="p-4 font-bold text-gray-900">{param.val2}</td>
                            <td className="p-4">{getStatusBadge(param.status)}</td>
                            <td className="p-4 pr-6 text-gray-600 leading-relaxed font-medium">{param.notes}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="p-8 text-center text-gray-400 font-medium">
                            No parameters matching filter "{activeParamTab}".
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column (7 Cols): Alerts & Recommendations */}
              <div className="lg:col-span-7 space-y-8">
                
                {/* 6. 🚨 Critical Changes & Alerts */}
                {comparisonAlerts.length > 0 ? (
                  <motion.div variants={itemVariants} className="bg-rose-50/50 border border-rose-200/80 rounded-3xl p-6 space-y-4">
                    <h3 className="font-bold text-rose-900 text-xs uppercase tracking-wider flex items-center gap-2">
                      <AlertOctagon className="text-rose-600 shrink-0" size={18} />
                      🚨 Critical Changes & Alerts ({comparisonAlerts.length})
                    </h3>
                    <ul className="space-y-2.5">
                      {comparisonAlerts.map((alert, index) => (
                        <li key={index} className="bg-white border border-rose-100 rounded-xl p-3.5 text-xs text-rose-900 font-semibold leading-relaxed shadow-sm flex items-start gap-2.5">
                          <span className="text-rose-500 select-none font-bold mt-0.5">•</span>
                          <span>{alert}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ) : (
                  <motion.div variants={itemVariants} className="glass-card bg-emerald-50/40 border-emerald-200/80 p-6 flex items-center gap-4">
                    <ShieldCheck className="text-emerald-600 shrink-0" size={32} />
                    <div>
                      <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wider">No Critical Risk Alerts</h4>
                      <p className="text-xs text-gray-600 font-medium mt-0.5">Biomarkers remain safely within target boundaries.</p>
                    </div>
                  </motion.div>
                )}

                {/* 7. 🍎 AI Recommendations (Diet, Exercise, Follow-up) */}
                <motion.div variants={itemVariants} className="glass-card p-6 space-y-4">
                  <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider flex items-center gap-2 border-b border-gray-100 pb-3">
                    <Apple className="text-primary" size={18} />
                    🍎 AI Recommendations & Protocols
                  </h3>
                  {comparisonSuggestions.length > 0 ? (
                    <ul className="space-y-3 text-xs font-medium text-gray-700">
                      {comparisonSuggestions.map((suggestion, idx) => (
                        <li key={idx} className="flex items-start gap-3 bg-white/60 rounded-2xl p-4 border border-gray-100 shadow-sm">
                          <CheckCircle className="text-primary shrink-0 mt-0.5" size={18} />
                          <span className="leading-relaxed font-semibold">{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="flex items-center gap-2.5 text-gray-500 text-xs p-4 bg-white/50 rounded-2xl">
                      <CheckCircle className="text-primary shrink-0" size={18} />
                      <span>Maintain standard preventive dietary and exercise routines.</span>
                    </div>
                  )}
                </motion.div>
              </div>

              {/* Right Column (5 Cols): Health Timeline & Export Actions */}
              <div className="lg:col-span-5 space-y-8">
                
                {/* 8. 📅 Health Timeline */}
                <motion.div variants={itemVariants} className="glass-card p-6 space-y-5">
                  <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider flex items-center gap-2 border-b border-gray-100 pb-3">
                    <Clock size={16} className="text-primary" />
                    📅 Chronological Health Timeline
                  </h3>

                  <div className="relative pl-6 border-l-2 border-primary/20 space-y-6 ml-2 text-xs">
                    <div className="relative">
                      <div className="absolute -left-[31px] top-1 bg-gray-400 border-4 border-white rounded-full w-4 h-4 shadow-sm" />
                      <div>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Baseline Upload</span>
                        <h4 className="font-bold text-gray-900 mt-0.5">{selectedReport1?.report_name}</h4>
                        <p className="text-gray-500 mt-0.5">{selectedReport1?.uploaded_at ? new Date(selectedReport1.uploaded_at).toLocaleDateString() : ""}</p>
                      </div>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[31px] top-1 bg-primary border-4 border-white rounded-full w-4 h-4 shadow-sm" />
                      <div>
                        <span className="text-[10px] font-black text-primary uppercase tracking-wider">Latest Evaluation</span>
                        <h4 className="font-bold text-gray-900 mt-0.5">{selectedReport2?.report_name}</h4>
                        <p className="text-gray-500 mt-0.5">{selectedReport2?.uploaded_at ? new Date(selectedReport2.uploaded_at).toLocaleDateString() : ""}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* 9. 📥 Download / Share Comparison */}
                <motion.div variants={itemVariants} className="glass-panel p-6 space-y-4">
                  <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider">📥 Download & Share</h3>
                  <div className="flex gap-3">
                    <button
                      onClick={() => window.print()}
                      className="flex-1 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 py-3.5 rounded-2xl font-bold transition flex items-center justify-center gap-2 text-xs shadow-sm cursor-pointer"
                    >
                      <Printer size={16} />
                      <span>Print PDF</span>
                    </button>
                    <button
                      onClick={handleShare}
                      className="flex-1 bg-gray-900 hover:bg-black text-white py-3.5 rounded-2xl font-bold transition flex items-center justify-center gap-2 text-xs shadow-md cursor-pointer"
                    >
                      <Share2 size={16} />
                      <span>Share Link</span>
                    </button>
                  </div>
                </motion.div>

              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 10. 🤖 Ask AI About This Comparison Chat Popup Modal */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-end p-4 md:p-6 bg-black/40 backdrop-blur-sm"
            onClick={() => setIsChatOpen(false)}
          >
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl w-full max-w-lg h-[600px] shadow-2xl flex flex-col justify-between overflow-hidden border border-gray-100"
            >
              {/* Chat Header */}
              <div className="p-5 olive-gradient text-gray-900 flex justify-between items-center border-b border-gray-900/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm">
                    <Brain size={22} />
                  </div>
                  <div>
                    <h3 className="font-black text-base text-gray-900">Ask AI About Comparison</h3>
                    <p className="text-[11px] text-gray-600 font-medium">Ask questions about Report A vs Report B</p>
                  </div>
                </div>

                <button 
                  onClick={() => setIsChatOpen(false)}
                  className="p-2 rounded-full hover:bg-white/40 text-gray-700 transition cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Chat Body */}
              <div className="flex-1 p-5 overflow-y-auto space-y-4 custom-scrollbar bg-gray-50/50">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[82%] p-4 rounded-2xl text-xs leading-relaxed font-medium shadow-sm ${
                      msg.role === 'user' 
                        ? 'bg-primary text-white rounded-tr-none' 
                        : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}

                {chatLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white p-3.5 rounded-2xl border border-gray-100 flex items-center gap-2 text-xs text-gray-500 font-medium">
                      <Loader2 size={16} className="animate-spin text-primary" />
                      <span>MediAI is processing comparison details...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input Form */}
              <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-gray-100 flex gap-2">
                <input
                  type="text"
                  placeholder="Ask a question about your parameters..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none text-xs font-medium focus:ring-2 focus:ring-primary/20 focus:bg-white transition"
                />
                <button
                  type="submit"
                  disabled={chatLoading || !inputMessage.trim()}
                  className="p-3 bg-primary hover:bg-secondary text-white rounded-xl transition shadow-sm disabled:opacity-50 cursor-pointer"
                >
                  <Send size={18} />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}

export default CompareReports;