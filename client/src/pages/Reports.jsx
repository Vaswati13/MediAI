import { useEffect, useState } from "react";
import { 
  Eye, 
  Download, 
  Sparkles, 
  Search, 
  Loader2, 
  FileText, 
  Droplet, 
  Activity, 
  FlaskConical, 
  HeartPulse, 
  FileImage, 
  Plus,
  TrendingUp,
  AlertCircle,
  Trash2,
  CheckCircle
} from "lucide-react";
import { getReports, deleteReport } from "../api/reportApi";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

function Reports() {
  const [reports, setReports] = useState([]);
  const [analyzingId, setAnalyzingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [statusMessage, setStatusMessage] = useState(null);
  const navigate = useNavigate();

  const patientId = "bdeb9c4e-2af9-421f-8f65-de3a1ed9f99a";

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const data = await getReports(patientId);
        setReports(data);
      } catch (err) {
        console.error("Error fetching reports:", err);
      }
    };
    fetchReports();
  }, []);

  const showNotification = (msg, isError = false) => {
    setStatusMessage({ text: msg, isError });
    setTimeout(() => setStatusMessage(null), 4000);
  };

  const handleAnalyze = async (report) => {
    try {
      setAnalyzingId(report.id);
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/analysis/${report.id}`);

      if (!res.data?.success || !res.data?.analysis) {
        throw new Error(res.data?.message || "AI analysis returned no data.");
      }

      setReports((prev) =>
        prev.map((item) =>
          item.id === report.id ? { ...item, ai_status: "Completed" } : item
        )
      );

      showNotification("AI analysis completed successfully.");
      navigate("/analysis", {
        state: { analysis: res.data.analysis },
      });
    } catch (err) {
      console.error(err);
      showNotification(err.response?.data?.message || err.message || "Analysis failed. Make sure the report file is present on the server.", true);
    } finally {
      setAnalyzingId(null);
    }
  };

  const handleDelete = async (reportId) => {
    try {
      setDeletingId(reportId);
      await deleteReport(reportId);
      setReports((prev) => prev.filter((r) => r.id !== reportId));
      showNotification("Report deleted successfully");
    } catch (err) {
      console.error("Delete report error:", err);
      showNotification("Failed to delete report. Please try again.", true);
    } finally {
      setDeletingId(null);
    }
  };

  const getReportIcon = (type) => {
    const lowerType = type?.toLowerCase() || "";
    if (lowerType.includes("blood")) return <Droplet size={24} />;
    if (lowerType.includes("cbc")) return <Activity size={24} />;
    if (lowerType.includes("urine")) return <FlaskConical size={24} />;
    if (lowerType.includes("x-ray") || lowerType.includes("mri") || lowerType.includes("ct")) {
      return <FileImage size={24} />;
    }
    if (lowerType.includes("ecg")) return <HeartPulse size={24} />;
    return <FileText size={24} />;
  };

  const totalCount = reports.length;
  const analyzedCount = reports.filter(r => r.ai_status?.toLowerCase() === "completed").length;
  const pendingCount = totalCount - analyzedCount;

  const filters = ["All", "CBC", "Blood Test", "Urine Test", "Scans", "Other"];

  const filteredReports = reports.filter((report) => {
    const matchesSearch = 
      report.report_name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      report.report_type.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeFilter === "All") return matchesSearch;
    if (activeFilter === "Scans") {
      const isScan = ["x-ray", "mri", "ct scan"].includes(report.report_type.toLowerCase());
      return matchesSearch && isScan;
    }
    if (activeFilter === "Other") {
      const isStandard = ["cbc", "blood test", "urine test", "x-ray", "mri", "ct scan"].includes(report.report_type.toLowerCase());
      return matchesSearch && !isStandard;
    }
    return matchesSearch && report.report_type.toLowerCase() === activeFilter.toLowerCase();
  });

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
      className="space-y-8 pb-10"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      
      {/* Hero Banner Section */}
      <motion.div 
        variants={itemVariants}
        className="relative overflow-hidden rounded-[32px] olive-gradient p-10 shadow-[0_20px_50px_rgba(91,127,68,0.15)]"
      >
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary/20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="max-w-xl space-y-4">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/40 backdrop-blur-md px-4 py-1.5 rounded-full text-primary text-sm font-bold tracking-wide border border-white/50"
            >
              <TrendingUp size={16} className="text-primary" />
              Your Medical Reports
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
              Medical Reports
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              View your medical history, manage reports, and get simple AI-powered health insights.
            </p>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/upload")}
            className="bg-primary hover:bg-secondary text-white px-8 py-4 rounded-full font-bold transition-all shadow-[0_8px_20px_rgba(91,127,68,0.3)] flex items-center gap-2 flex-shrink-0"
          >
            <Plus size={20} />
            <span>Upload New Report</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Notification Toast/Banner */}
      <AnimatePresence>
        {statusMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`p-4 rounded-2xl border font-bold text-sm flex items-center gap-3 shadow-md ${
              statusMessage.isError
                ? "bg-rose-50 border-rose-200 text-rose-800"
                : "bg-emerald-50 border-emerald-200 text-emerald-800"
            }`}
          >
            {statusMessage.isError ? (
              <AlertCircle size={20} className="text-rose-600 shrink-0" />
            ) : (
              <CheckCircle size={20} className="text-emerald-600 shrink-0" />
            )}
            <span>{statusMessage.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Statistics Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="glass-card p-6 flex justify-between items-center group">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Records</p>
            <h3 className="text-3xl font-black text-gray-900 mt-2">{totalCount}</h3>
          </div>
          <div className="w-14 h-14 rounded-full bg-soft-bg text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
            <FileText size={24} />
          </div>
        </div>

        <div className="glass-card p-6 flex justify-between items-center group">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">AI Analyzed</p>
            <h3 className="text-3xl font-black text-primary mt-2">{analyzedCount}</h3>
          </div>
          <div className="w-14 h-14 rounded-full bg-soft-bg text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
            <Sparkles size={24} />
          </div>
        </div>

        <div className="glass-card p-6 flex justify-between items-center group">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider"> Pending Analysis</p>
            <h3 className="text-3xl font-black text-orange-500 mt-2">{pendingCount}</h3>
          </div>
          <div className="w-14 h-14 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Loader2 size={24} className={pendingCount > 0 ? "animate-spin" : ""} />
          </div>
        </div>
      </motion.div>

      {/* Search & Filter */}
      <motion.div variants={itemVariants} className="glass-card p-4 flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            placeholder="Search reports..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-none bg-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm font-medium text-gray-700 shadow-sm"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                activeFilter === filter
                  ? "bg-primary text-white shadow-md shadow-primary/30"
                  : "bg-white text-gray-600 hover:bg-soft-bg hover:text-primary shadow-sm"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Reports Grid */}
      <motion.div variants={itemVariants} className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredReports.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center py-20 glass-card flex flex-col items-center justify-center"
            >
              <AlertCircle size={48} className="text-gray-300 mb-4" />
              <h3 className="text-xl font-bold text-gray-900">No Matching Reports</h3>
              <p className="text-gray-500 mt-2 max-w-sm leading-relaxed">
                We couldn't find any reports matching your criteria. Try adjusting your search or filters.
              </p>
              <button
                onClick={() => { setSearchQuery(""); setActiveFilter("All"); }}
                className="mt-6 px-6 py-2 bg-soft-bg text-primary rounded-full font-bold hover:bg-primary hover:text-white transition-colors"
              >
                Clear Filters
              </button>
            </motion.div>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredReports.map((report) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -5 }}
                  key={report.id}
                  className="glass-card p-6 flex flex-col justify-between group hover:shadow-[0_15px_40px_rgba(91,127,68,0.12)] transition-all duration-300 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-start gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-primary shadow-sm border border-gray-100 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300 shrink-0">
                        {getReportIcon(report.report_type)}
                      </div>
                      
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        report.ai_status?.toLowerCase() === "completed"
                          ? "bg-soft-bg text-primary"
                          : "bg-orange-50 text-orange-600 animate-pulse"
                      }`}>
                        Status: {report.ai_status || "Pending"}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-900 text-lg line-clamp-1 group-hover:text-primary transition-colors">
                        {report.report_name}
                      </h3>
                      <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mt-1">
                        {report.report_type}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-gray-100/50 pt-5 mt-5">
                    <span className="text-xs text-gray-500 font-medium bg-white px-3 py-1.5 rounded-lg shadow-sm border border-gray-100">
                      {new Date(report.uploaded_at).toLocaleDateString()}
                    </span>

                    <div className="flex gap-2">
                      <button
                        onClick={() => window.open(`${import.meta.env.VITE_API_URL}${report.file_url}`, "_blank")}
                        className="w-10 h-10 rounded-xl bg-white text-gray-600 flex items-center justify-center hover:text-primary hover:bg-soft-bg transition-colors shadow-sm border border-gray-100"
                        title="View File"
                      >
                        <Eye size={18} />
                      </button>

                      <button
                        onClick={() => handleAnalyze(report)}
                        disabled={analyzingId !== null}
                        className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center hover:bg-secondary transition-colors shadow-sm disabled:opacity-50"
                        title="AI Analysis"
                      >
                        {analyzingId === report.id ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
                      </button>

                      <button
                        onClick={() => {
                          const filename = report.file_url.split("/").pop();
                          window.open(`${import.meta.env.VITE_API_URL}/reports/download/${filename}`, "_blank");
                        }}
                        className="w-10 h-10 rounded-xl bg-gray-900 text-white flex items-center justify-center hover:bg-gray-800 transition-colors shadow-sm"
                        title="Download Report"
                      >
                        <Download size={18} />
                      </button>

                      <button
                        onClick={() => handleDelete(report.id)}
                        disabled={deletingId === report.id}
                        className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center hover:bg-rose-500 hover:text-white transition-colors shadow-sm border border-rose-100 disabled:opacity-50"
                        title="Delete Report"
                      >
                        {deletingId === report.id ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

export default Reports;