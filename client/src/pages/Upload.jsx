import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  UploadCloud,
  FileText,
  User,
  FlaskConical,
  CheckCircle2,
  Loader2,
  HeartPulse,
  ShieldAlert,
  Apple,
  Clock,
  Sparkles,
  ArrowRight,
  Info
} from "lucide-react";

function Upload() {
  const navigate = useNavigate();
  const [patientId, setPatientId] = useState(
    "bdeb9c4e-2af9-421f-8f65-de3a1ed9f99a"
  );

  const [reportName, setReportName] = useState("");
  const [reportType, setReportType] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [uploadStatus, setUploadStatus] = useState(null);

  const showStatus = (text, isError = false) => {
    setUploadStatus({ text, isError });
    setTimeout(() => setUploadStatus(null), 5000);
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      showStatus("Please select a report file first.", true);
      return;
    }

    const formData = new FormData();
    formData.append("patient_id", patientId);
    formData.append("report_name", reportName || file.name);
    formData.append("report_type", reportType || "Blood Test");
    formData.append("report", file);

    try {
      setLoading(true);
      setLoadingAnalysis(true);
      setAnalysisResult(null);

      // 1. Upload file
      const uploadRes = await axios.post(
 `${import.meta.env.VITE_API_URL}/reports/upload`,
 formData,
 {
   headers:{
     "Content-Type":"multipart/form-data"
   }
 }
);

      // Get the uploaded report's database ID
      const reportId = uploadRes.data.data?.[0]?.id;
      if (!reportId) {
        throw new Error("Did not receive a report ID from upload.");
      }

      // 2. Perform real-time AI analysis on the uploaded file
      const analysisRes = await axios.post(
 `${import.meta.env.VITE_API_URL}/analysis/${reportId}`,
 {}
);
      if (analysisRes.data.success && analysisRes.data.analysis) {
        setAnalysisResult(analysisRes.data.analysis);
        showStatus("Report Uploaded & Analyzed Successfully!");
      } else {
        showStatus("Report uploaded, but AI analysis returned no data.", true);
      }

      setReportName("");
      setReportType("");
      setFile(null);

    } catch (err) {
      console.error(err);
      showStatus(err.response?.data?.message || err.message || "Upload or analysis failed.", true);
    } finally {
      setLoading(false);
      setLoadingAnalysis(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Widget */}
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-[#355126] via-[#4f7038] to-[#6f934d] p-8 md:p-12 text-white shadow-xl">
        <div className="absolute -top-10 -left-10 w-44 h-44 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-white/10 rounded-full blur-2xl"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-white text-xs font-bold uppercase tracking-wider mb-4 border border-white/10">
              <Sparkles size={14} className="text-green-200" />
              Document Analysis
            </div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">
              Upload Medical Report
            </h1>
            <p className="mt-2 text-green-100 text-sm md:text-base leading-relaxed">
              Submit blood tests, CBC reports, urine screens, or imaging results. Our HIPAA-secure clinical NLP engine will scan diagnostic markers and return a clear health assessment.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shrink-0 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-lg">🧬</div>
            <div className="text-xs">
              <p className="font-bold">Instant Report Processing</p>
              <p className="text-green-200">Smart Health Insights
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Left Side: Upload Form (5 Columns) */}
        <div className="lg:col-span-5 bg-white rounded-3xl shadow-md border border-green-50 p-6 flex flex-col justify-between space-y-6">
          <div>
            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-800">Diagnostics Uploader</h2>
              <p className="text-xs text-slate-500 mt-1">Complete document metadata details below to upload.</p>
            </div>

            <form onSubmit={handleUpload} className="space-y-5">
              
              {/* Patient ID */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1.5">
                  <User size={14} className="text-slate-400" />
                  Patient ID
                </label>
                <input
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  className="w-full border border-slate-200/80 rounded-xl p-3 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-green-100 focus:border-[#4f7038] outline-none text-sm transition duration-200 font-semibold text-slate-800"
                />
              </div>

              {/* Report Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1.5">
                  <FileText size={14} className="text-slate-400" />
                  Report Name
                </label>
                <input
                  placeholder="e.g. CBC Blood Report"
                  value={reportName}
                  onChange={(e) => setReportName(e.target.value)}
                  className="w-full border border-slate-200/80 rounded-xl p-3 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-green-100 focus:border-[#4f7038] outline-none text-sm transition duration-200 font-medium text-slate-800"
                />
              </div>

              {/* Report Type */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1.5">
                  <FlaskConical size={14} className="text-slate-400" />
                  Report Type
                </label>
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  className="w-full border border-slate-200/80 rounded-xl p-3 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-green-100 focus:border-[#4f7038] outline-none text-sm transition duration-200 font-semibold text-slate-800"
                >
                  <option value="">Select Report Type</option>
                  <option>CBC</option>
                  <option>Blood Test</option>
                  <option>Urine Test</option>
                  <option>X-Ray</option>
                  <option>MRI</option>
                  <option>CT Scan</option>
                  <option>ECG</option>
                  <option>Diabetes</option>
                  <option>Thyroid</option>
                </select>
              </div>

              {/* Drag & Drop Area */}
              <label className="border-2 border-dashed border-green-200 hover:border-green-400 bg-green-50/20 hover:bg-green-50/50 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 min-h-[160px] group">
                <UploadCloud
                  size={42}
                  className="text-green-700 transition-transform duration-300 group-hover:scale-110"
                />
                <p className="mt-3 font-bold text-slate-800 text-sm">
                  Drag & Drop Medical Report
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  PDF, JPG, PNG files
                </p>
                <span className="mt-3 bg-green-50 hover:bg-green-100 border border-green-200/50 text-[#355126] text-xs font-bold px-4 py-2 rounded-xl transition duration-200">
                  Select Document
                </span>
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  hidden
                  onChange={(e) => setFile(e.target.files[0])}
                />
              </label>

              {file && (
                <div className="bg-green-50/50 border border-green-100 rounded-xl p-3 flex justify-between items-center animate-fadeIn">
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-slate-800 text-xs truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {(file.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                  <CheckCircle2 className="text-green-600 shrink-0 ml-2" size={18} />
                </div>
              )}

              {uploadStatus && (
                <div
                  className={`p-3.5 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-all ${
                    uploadStatus.isError
                      ? "bg-rose-50 border border-rose-200 text-rose-800"
                      : "bg-emerald-50 border border-emerald-200 text-emerald-800"
                  }`}
                >
                  {uploadStatus.isError ? (
                    <ShieldAlert size={16} className="text-rose-600 shrink-0" />
                  ) : (
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                  )}
                  <span>{uploadStatus.text}</span>
                </div>
              )}

              <button
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#355126] to-[#4f7038] hover:from-[#4f7038] hover:to-[#6f934d] text-white py-3.5 rounded-xl font-bold transition shadow-md disabled:opacity-50 hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer text-sm"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={16} />
                    Uploading to Clinical Gateway...
                  </>
                ) : (
                  <>
                    <span>Upload & Run AI Analysis</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>

            </form>
          </div>
        </div>

        {/* Right Side: AI Interpretation Hub (7 Columns) */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-green-50 shadow-md p-6 flex flex-col min-h-[550px]">
          
          <div className="flex justify-between items-center border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                {analysisResult ? "Real-time AI Results" : " AI Health Insights"}
              </h2>
              <p className="text-xs text-slate-500 mt-1">Structured medical summaries and biomarker assessments.</p>
            </div>
            {analysisResult && (
              <span className="bg-green-50 text-green-700 text-[10px] font-bold px-2.5 py-1 rounded-full border border-green-200/50 uppercase tracking-wider">
                Live Assessment
              </span>
            )}
          </div>

          {loadingAnalysis ? (
            <div className="flex-1 flex flex-col justify-center items-center text-center p-8">
              <Loader2 size={48} className="animate-spin text-green-700 mb-4" />
              <h3 className="text-base font-bold text-slate-800">Processing Medical Assessment</h3>
              <p className="text-slate-500 text-xs max-w-xs mt-2 leading-relaxed">
                Extracting lab values, mapping critical health markers, and formatting nutritional recommendations...
              </p>
            </div>
          ) : analysisResult ? (
            <div className="mt-6 flex-1 overflow-y-auto space-y-5 max-h-[550px] pr-1 custom-scrollbar">
              
              {/* Health Score Circular Badge */}
              {analysisResult.health_score !== null && (
                <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-4 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-green-50 border border-green-100 flex items-center justify-center text-green-700 font-black text-lg">
                      {analysisResult.health_score}
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Calculated Health Score</p>
                      <h4 className="text-sm font-bold text-slate-700 mt-0.5">Biomarker Health Index</h4>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${
                    analysisResult.health_score >= 85 
                      ? "bg-green-50 text-green-700 border-green-200/50" 
                      : analysisResult.health_score >= 70 
                        ? "bg-amber-50 text-amber-700 border-amber-200/50" 
                        : "bg-red-50 text-red-700 border-red-200/50"
                  }`}>
                    {analysisResult.health_score >= 85 ? "Excellent" : analysisResult.health_score >= 70 ? "Moderate" : "Care Needed"}
                  </span>
                </div>
              )}

              {/* Summary Card */}
              <div className="bg-[#fafcfa] border border-green-200/30 rounded-2xl p-5 hover:bg-white hover:border-green-200 transition duration-300">
                <h4 className="text-xs font-bold text-green-950 uppercase tracking-wider flex items-center gap-2 mb-3">
                  <div className="p-1.5 bg-green-500/10 text-green-700 rounded-lg">
                    <HeartPulse size={14} />
                  </div>
                  Clinical Summary
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line font-medium break-words">
                  {analysisResult.summary}
                </p>
              </div>

              {/* Abnormal Markers Risks */}
              {analysisResult.risks && analysisResult.risks.length > 0 && (
                <div className="bg-rose-50/30 border border-rose-500/10 rounded-2xl p-5 hover:bg-rose-50/50 transition duration-300">
                  <h4 className="text-xs font-bold text-rose-950 uppercase tracking-wider flex items-center gap-2 mb-3">
                    <div className="p-1.5 bg-rose-500/10 text-rose-700 rounded-lg">
                      <ShieldAlert size={14} />
                    </div>
                    Abnormal Markers ({analysisResult.risks.length})
                  </h4>
                  <ul className="space-y-2 text-xs text-rose-900 font-medium">
                    {analysisResult.risks.map((risk, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-rose-500 select-none font-bold">•</span>
                        <span>{risk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Diet Recommendation */}
              {analysisResult.diet && analysisResult.diet.length > 0 && (
                <div className="bg-emerald-50/30 border border-emerald-500/10 rounded-2xl p-5 hover:bg-emerald-50/50 transition duration-300">
                  <h4 className="text-xs font-bold text-emerald-950 uppercase tracking-wider flex items-center gap-2 mb-3">
                    <div className="p-1.5 bg-emerald-500/10 text-emerald-700 rounded-lg">
                      <Apple size={14} />
                    </div>
                    Dietary Recommendations
                  </h4>
                  <ul className="space-y-2 text-xs text-emerald-900 font-medium">
                    {analysisResult.diet.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-emerald-500 select-none font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Follow Up Card */}
              {analysisResult.follow_up && (
                <div className="bg-blue-50/30 border border-blue-500/10 rounded-2xl p-5 hover:bg-blue-50/50 transition duration-300">
                  <h4 className="text-xs font-bold text-blue-950 uppercase tracking-wider flex items-center gap-2 mb-3">
                    <div className="p-1.5 bg-blue-500/10 text-blue-700 rounded-lg">
                      <Clock size={14} />
                    </div>
                    Clinical Follow-up Advice
                  </h4>
                  <p className="text-xs text-blue-900 leading-relaxed font-medium">
                    {analysisResult.follow_up}
                  </p>
                </div>
              )}

              <button
                onClick={() => navigate("/analysis", { state: { analysis: analysisResult } })}
                className="w-full bg-[#355126] hover:bg-[#4f7038] text-white py-3 rounded-xl font-bold transition duration-300 shadow-md text-xs text-center cursor-pointer"
              >
                View Fullscreen Interactive Report
              </button>

            </div>
          ) : (
            <div className="flex-grow flex flex-col justify-between mt-6">
              <div className="grid md:grid-cols-2 gap-4">
                
                <div className="p-4 bg-slate-50/50 border border-slate-100 rounded-2xl flex gap-3.5 items-start">
                  <span className="text-xl shrink-0">🤖</span>
                  <div>
                    <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wide">AI Summary Extraction</h3>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">Converts complicated medical jargon into a simple, patient-friendly health summary.</p>
                  </div>
                </div>

                <div className="p-4 bg-slate-50/50 border border-slate-100 rounded-2xl flex gap-3.5 items-start">
                  <span className="text-xl shrink-0">📊</span>
                  <div>
                    <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wide">Health Score Mapping</h3>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">Calculates an overall health rating index based on reference ranges.</p>
                  </div>
                </div>

                <div className="p-4 bg-slate-50/50 border border-slate-100 rounded-2xl flex gap-3.5 items-start">
                  <span className="text-xl shrink-0">⚠️</span>
                  <div>
                    <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wide">Critical Risk Flags</h3>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">Automatically highlights out-of-range clinical indices for quick review.</p>
                  </div>
                </div>

                <div className="p-4 bg-slate-50/50 border border-slate-100 rounded-2xl flex gap-3.5 items-start">
                  <span className="text-xl shrink-0">🍎</span>
                  <div>
                    <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wide">Diet & Nutrition</h3>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">Formulates custom dietary adjustments and vitamin supplements.</p>
                  </div>
                </div>

              </div>

              <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-4 flex gap-3 mt-6">
                <Info className="text-blue-600 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-blue-900 leading-relaxed font-medium">
                  <strong>Clinical Notice:</strong> Live analysis requires clear document scans. Uploading a blurry image may impact OCR parsing accuracy.
                </p>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Upload;