import {
  HeartPulse,
  FileText,
  Brain,
  Eye,
  Download,
  Sparkles,
  Bell,
  Loader2,
  Calendar,
  ChevronRight,
  Upload,
  GitCompare,
  FileSearch,
  Clock,
  ArrowRight,
  Pill,
  Activity,
  Trash2,
  AlertCircle,
  CheckCircle
} from "lucide-react";

import { useEffect, useState } from "react";
import { getReports, deleteReport } from "../api/reportApi";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

function Dashboard() {
  const [reports, setReports] = useState([]);
  const navigate = useNavigate();
  const patientId = "bdeb9c4e-2af9-421f-8f65-de3a1ed9f99a";
  const [analyzingId, setAnalyzingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [statusMessage, setStatusMessage] = useState(null);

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
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/analysis/${report.id}`,

        {}
      );

      navigate("/analysis", {
        state: { analysis: res.data.analysis },
      });
    } catch (err) {
      console.error(err);
      showNotification("Analysis failed. Make sure the report file is present on the server.", true);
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

  const aiAnalysisCount = reports.filter((r) => r.ai_status?.toLowerCase() === "completed").length;

  const quickActions = [
    { title: "Upload Report", desc: "Submit diagnostic files", icon: Upload, path: "/upload", color: "bg-primary text-black" },
    { title: "Compare Reports", desc: "Track biomarker trends", icon: GitCompare, path: "/compare", color: "bg-white text-primary border border-primary/20 hover:border-primary/50" },
    { title: "Prescription Decoder", desc: "Scan medical handwriting", icon: FileSearch, path: "/prescription", color: "bg-white text-primary border border-primary/20 hover:border-primary/50" },
  ];

  // Animation variants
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
      {/* Premium Hero */}
      <motion.div 
        variants={itemVariants}
        className="relative overflow-hidden rounded-[32px] olive-gradient p-10 shadow-[0_20px_50px_rgba(91,127,68,0.15)]"
      >
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary/20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4"></div>

        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="space-y-4 max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/40 backdrop-blur-md px-4 py-1.5 rounded-full text-primary text-sm font-bold tracking-wide border border-white/50"
            >
              <Sparkles size={16} className="text-primary animate-pulse" />
              MediAI Secure Dashboard
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
              Hello, Vaswati 👋<br/>
              <span className="text-primary font-medium text-3xl md:text-4xl">Here's your health overview.</span>
            </h1>
          </div>

          {/* Health Score Ring Widget in Hero */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, type: "spring" }}
            className="glass-panel p-5 flex items-center gap-5 shrink-0"
          >
            <div className="relative w-20 h-20 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="rgba(255,255,255,0.4)" strokeWidth="8" />
                <motion.circle 
                  cx="50" cy="50" r="40" fill="transparent" stroke="#5B7F44" strokeWidth="8" 
                  strokeLinecap="round"
                  initial={{ strokeDasharray: "251.2", strokeDashoffset: "251.2" }}
                  animate={{ strokeDashoffset: "20.1" }} // 92%
                  transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-gray-900">92</span>
              </div>
            </div>
            <div>
              <div className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-1">Health Score</div>
              <span className="text-[10px] font-bold text-white bg-primary px-2.5 py-1 rounded-full uppercase tracking-wide">Optimal</span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Content Area (8 Cols) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Quick Actions */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {quickActions.map((action, idx) => (
              <motion.div
                key={action.title}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(action.path)}
                className={`glass-card p-5 cursor-pointer flex flex-col justify-between h-36 ${action.color === 'bg-primary text-white' ? 'bg-primary text-white border-primary shadow-lg shadow-primary/30' : 'bg-white'}`}
              >
                <div className={`p-3 rounded-2xl w-fit ${action.color === 'bg-primary text-white' ? 'bg-white/20' : 'bg-primary/10'}`}>
                  <action.icon size={22} className={action.color === 'bg-primary text-white' ? 'text-white' : 'text-primary'} />
                </div>
                <div>
                  <h4 className={`font-bold text-sm ${action.color === 'bg-primary text-white' ? 'text-white' : 'text-gray-900'}`}>{action.title}</h4>
                  <p className={`text-xs mt-1 ${action.color === 'bg-primary text-white' ? 'text-white/80' : 'text-gray-500'}`}>{action.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Statistics Cards */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
            <div className="glass-card p-6 flex items-center justify-between group">
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Reports</span>
                <div className="text-4xl font-black text-gray-900 mt-2">
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }}>{reports.length}</motion.span>
                </div>
              </div>
              <div className="w-14 h-14 rounded-full bg-soft-bg flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <FileText size={24} />
              </div>
            </div>
            <div className="glass-card p-6 flex items-center justify-between group">
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">AI Insights</span>
                <div className="text-4xl font-black text-gray-900 mt-2">
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }}>{aiAnalysisCount}</motion.span>
                </div>
              </div>
              <div className="w-14 h-14 rounded-full bg-soft-bg flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <Brain size={24} />
              </div>
            </div>
          </motion.div>

          {/* Recent Reports */}
          <motion.div variants={itemVariants} className="glass-card p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-gray-900">Recent Reports</h2>
              <button onClick={() => navigate('/reports')} className="text-sm font-bold text-primary hover:text-secondary flex items-center gap-1 transition-colors">
                View All <ChevronRight size={16} />
              </button>
            </div>

            {reports.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-3xl">
                <p className="text-gray-500 font-medium">No medical records uploaded yet.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {reports.slice(0, 3).map((report, idx) => (
                  <motion.div
                    key={report.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * idx }}
                    className="group bg-white border border-gray-100 rounded-2xl p-4 hover:border-primary/30 hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-soft-bg flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                        <FileText size={20} />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 text-sm">{report.report_name}</h3>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-[11px] text-gray-500 font-medium bg-gray-100 px-2 py-0.5 rounded-full">{report.report_type}</span>
                          <span className="text-[11px] text-gray-400 flex items-center gap-1"><Calendar size={12} /> {new Date(report.uploaded_at).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button onClick={() => window.open(`${import.meta.env.VITE_API_URL}${report.file_url}`, "_blank")} className="p-2.5 text-gray-500 hover:text-primary hover:bg-soft-bg rounded-xl transition-colors" title="View">
                        <Eye size={18} />
                      </button>
                      <button onClick={() => {
                        const filename = report.file_url.split("/").pop();
                        window.open(`${import.meta.env.VITE_API_URL}/reports/download/${filename}`, "_blank");
                      }} className="p-2.5 text-gray-500 hover:text-primary hover:bg-soft-bg rounded-xl transition-colors" title="Download">
                        <Download size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(report.id)}
                        disabled={deletingId === report.id}
                        className="p-2.5 text-rose-500 hover:text-white hover:bg-rose-500 rounded-xl transition-colors disabled:opacity-50"
                        title="Delete Report"
                      >
                        {deletingId === report.id ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
                      </button>
                      <button 
                        onClick={() => handleAnalyze(report)}
                        disabled={analyzingId !== null}
                        className="px-4 py-2.5 bg-primary text-white rounded-xl text-xs font-bold hover:bg-secondary transition-colors disabled:opacity-50 flex items-center gap-2 shadow-sm"
                      >
                        {analyzingId === report.id ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                        Analyze
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* Sidebar Widgets (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Medicine Reminder */}
          <motion.div variants={itemVariants} className="glass-panel p-6 bg-gradient-to-br from-white to-soft-bg">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Bell className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-bold text-gray-900">Reminders</h3>
            </div>
            
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center">
                    <Pill size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Vitamin D3</h4>
                    <p className="text-xs text-gray-500">After Breakfast</p>
                  </div>
                </div>
                <div className="text-xs font-bold text-gray-900">09:00 AM</div>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center">
                    <Activity size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Blood Pressure Check</h4>
                    <p className="text-xs text-gray-500">Daily routine</p>
                  </div>
                </div>
                <div className="text-xs font-bold text-gray-900">02:00 PM</div>
              </div>
            </div>
          </motion.div>

          {/* Health Timeline */}
          <motion.div variants={itemVariants} className="glass-card p-6">
            <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-6">
              <Clock className="text-primary" size={18} />
              Health Timeline
            </h3>

            <div className="relative pl-6 border-l-2 border-gray-100 ml-2 space-y-6">
              {[
                { date: "Today", title: "AI Analysis Complete", desc: "CBC Report processed successfully.", color: "bg-primary" },
                { date: "Yesterday", title: "Prescription Uploaded", desc: "Dr. Sharma's handwritten note decoded.", color: "bg-secondary" },
                { date: "12 Aug", title: "Routine Checkup", desc: "Vitals recorded and updated.", color: "bg-gray-300" }
              ].map((event, i) => (
                <motion.div 
                  key={i} 
                  className="relative"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + (i * 0.1) }}
                >
                  <div className={`absolute -left-[31px] top-1 ${event.color} border-4 border-white rounded-full w-4 h-4 shadow-sm`} />
                  <div>
                    <span className="text-[10px] font-black text-primary uppercase tracking-wider">{event.date}</span>
                    <h4 className="font-bold text-gray-900 text-sm mt-0.5">{event.title}</h4>
                    <p className="text-gray-500 text-xs mt-1">{event.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
}

export default Dashboard;