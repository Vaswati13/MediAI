import { useState } from "react";
import { 
  UploadCloud, 
  Pill, 
  ScanText, 
  Clock, 
  Utensils, 
  AlertTriangle, 
  Activity, 
  Ban, 
  ShieldAlert, 
  Loader2, 
  CheckCircle2,
  FileText,
  Sparkles,
  ArrowRight,
  Info
} from "lucide-react";
import { uploadPrescription } from "../api/prescriptionApi";
import { motion, AnimatePresence } from "framer-motion";

function Prescription() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [decodedData, setDecodedData] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setError(null);
      if (selectedFile.type.startsWith("image/")) {
        setPreviewUrl(URL.createObjectURL(selectedFile));
      } else {
        setPreviewUrl(null);
      }
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      setError("Please upload a prescription.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("patientId", "bdeb9c4e-2af9-421f-8f65-de3a1ed9f99a");

    try {
      setLoading(true);
      setError(null);
      setDecodedData(null);

      const response = await uploadPrescription(formData);

      if (response.success && response.analysis) {
        setDecodedData(response.analysis);
      } else {
        setError("Failed to decode the prescription. Please verify the file and try again.");
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "An error occurred during decoding. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const BentoCard = ({ icon: Icon, title, content, type = "default", colSpan = "col-span-1", progress = null }) => {
    if (!content) return null;

    const themes = {
      emerald: {
        bg: "bg-primary/5 border-primary/20",
        iconBg: "bg-primary text-white shadow-sm shadow-primary/30",
        title: "text-primary",
        text: "text-gray-700",
        bar: "bg-primary"
      },
      blue: {
        bg: "bg-blue-50/60 border-blue-100",
        iconBg: "bg-blue-500 text-white shadow-sm shadow-blue-500/30",
        title: "text-blue-800",
        text: "text-gray-700",
        bar: "bg-blue-500"
      },
      rose: {
        bg: "bg-rose-50/60 border-rose-100",
        iconBg: "bg-rose-500 text-white shadow-sm shadow-rose-500/30",
        title: "text-rose-800",
        text: "text-gray-700",
        bar: "bg-rose-500"
      },
      default: {
        bg: "bg-white/50 border-gray-100",
        iconBg: "bg-gray-800 text-white shadow-sm shadow-gray-800/30",
        title: "text-gray-800",
        text: "text-gray-600",
        bar: "bg-gray-800"
      }
    };

    const style = themes[type];

    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        className={`${colSpan} ${style.bg} border rounded-3xl p-5 md:p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-start space-y-3 backdrop-blur-sm relative min-h-[140px] h-full`}
      >
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/40 rounded-full blur-2xl"></div>
        <div className="space-y-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl ${style.iconBg}`}>
              <Icon size={18} />
            </div>
            <h4 className={`text-[11px] font-bold uppercase tracking-wider ${style.title}`}>
              {title}
            </h4>
          </div>
          <p className={`text-sm leading-relaxed font-semibold whitespace-pre-line break-words ${style.text}`}>
            {content}
          </p>
        </div>

        {progress !== null && (
          <div className="space-y-1.5 pt-3 border-t border-gray-200/40 relative z-10 mt-auto">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-gray-500 uppercase">Compliance</span>
              <span className="text-xs font-black text-gray-800">{progress}%</span>
            </div>
            <div className="w-full bg-black/5 h-2 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, delay: 0.2 }}
                className={`h-full ${style.bar} rounded-full`} 
              />
            </div>
          </div>
        )}
      </motion.div>
    );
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
      className="space-y-8 pb-10"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes laserScan {
          0% { top: -10%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 110%; opacity: 0; }
        }
        .laser-sweep {
          position: absolute;
          left: 0;
          width: 100%;
          height: 4px;
          background: linear-gradient(90deg, transparent, rgba(91,127,68,1), transparent);
          box-shadow: 0 0 15px rgba(91,127,68,0.8), 0 0 5px rgba(91,127,68,1);
          animation: laserScan 2.5s infinite ease-in-out;
          z-index: 20;
        }
      `}} />

      {/* Header Widget */}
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
              <Sparkles size={16} className="text-primary" />
              Prescription Translation
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
              AI Prescription Decoder
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              Upload your doctor's handwritten or printed prescription, and our clinical AI will translate acronyms, transcribe handwriting, and clarify dosage instructions instantly.
            </p>
          </div>
          
          <div className="bg-white/40 backdrop-blur-md border border-white/50 rounded-2xl p-4 shrink-0 flex items-center gap-4 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center text-xl shadow-inner">
              🔒
            </div>
            <div>
              <p className="font-bold text-gray-900 text-sm">Your Data is Protected</p>
              <p className="text-primary text-xs font-semibold">Encrypted transmission</p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 w-full">
        
        {/* Left Side: Upload Panel */}
        <motion.div variants={itemVariants} className="xl:col-span-5 glass-panel p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Upload Prescription</h2>
              <p className="text-sm text-gray-500 mt-1">Select an image or document containing the prescription details.</p>
            </div>

            <div className="relative overflow-hidden rounded-3xl min-h-[300px] border-2 border-dashed border-primary/30 hover:border-primary bg-white/50 hover:bg-soft-bg cursor-pointer transition-all duration-300 flex flex-col items-center justify-center group">
              {loading && <div className="laser-sweep" />}

              <label className="w-full h-full p-8 flex flex-col items-center justify-center cursor-pointer select-none">
                {previewUrl ? (
                  <div className="relative w-full h-full flex justify-center items-center">
                    <img
                      src={previewUrl}
                      alt="Prescription preview"
                      className="max-h-64 rounded-2xl shadow-md object-contain border border-gray-100"
                    />
                  </div>
                ) : file ? (
                  <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center gap-4 text-center">
                    <div className="w-20 h-20 rounded-3xl bg-soft-bg flex items-center justify-center text-primary shadow-inner">
                      <FileText size={40} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-base max-w-[220px] truncate">{file.name}</p>
                      <p className="text-sm text-gray-500 mt-1 font-medium">{(file.size / 1024).toFixed(1)} KB</p>
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex flex-col items-center text-center">
                    <div className="w-20 h-20 rounded-3xl bg-soft-bg text-primary flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-300">
                      <UploadCloud size={36} />
                    </div>
                    <h3 className="text-base font-bold text-gray-900 mt-6">Drag & Drop Prescription</h3>
                    <p className="text-sm text-gray-500 mt-2">Supported formats: PDF, JPG, PNG</p>
                    <span className="mt-6 bg-primary hover:bg-secondary text-white text-sm font-bold px-6 py-3 rounded-full transition-colors shadow-sm shadow-primary/20">
                      Browse Files
                    </span>
                  </div>
                )}
                <input
                  hidden
                  type="file"
                  accept="image/*,application/pdf"
                  onChange={handleFileChange}
                />
              </label>
            </div>

            <AnimatePresence>
              {file && !previewUrl && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-primary/5 border border-primary/20 rounded-2xl p-4 flex items-center gap-4"
                >
                  <CheckCircle2 className="text-primary shrink-0" size={24} />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-bold text-gray-900 text-sm truncate">Ready to Decode</h4>
                    <p className="text-xs text-primary font-medium truncate">{file.name}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-rose-50 border border-rose-100 rounded-2xl p-5 flex gap-3 items-start text-rose-800"
                >
                  <ShieldAlert className="shrink-0 text-rose-500 mt-0.5" size={20} />
                  <p className="text-sm font-semibold leading-relaxed">{error}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            whileHover={!loading ? { scale: 1.02 } : {}}
            whileTap={!loading ? { scale: 0.98 } : {}}
            onClick={handleAnalyze}
            disabled={loading}
            className="w-full bg-primary hover:bg-secondary text-white py-4 rounded-2xl font-bold transition-colors shadow-lg shadow-primary/25 disabled:opacity-50 flex justify-center items-center gap-3 text-base mt-6"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Scanning Handwriting...
              </>
            ) : (
              <>
                <span>Start Decoding</span>
                <ArrowRight size={20} />
              </>
            )}
          </motion.button>
        </motion.div>

        {/* Right Side: AI Interpretation Hub */}
       <motion.div 
variants={itemVariants} 
className="xl:col-span-7 w-full min-w-0 overflow-hidden glass-panel p-8 flex flex-col min-h-[600px]"
>
          <div className="flex justify-between items-center border-b border-gray-100 pb-5 mb-8">
            <div>
              <h2 className="text-xl font-bold text-gray-900">AI Decoded Readouts</h2>
              <p className="text-sm text-gray-500 mt-1">Bento Grid overview of prescription ingredients and directives.</p>
            </div>
            <AnimatePresence>
              {decodedData && (
                <motion.span 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-soft-bg text-primary text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-wider"
                >
                  Successfully Decoded
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          {loading ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-grow flex flex-col justify-center items-center text-center p-8"
            >
              <Loader2 className="animate-spin text-primary mb-6" size={56} />
              <h3 className="text-xl font-bold text-gray-900">Decoding Writing & Abbreviations</h3>
              <p className="text-gray-500 text-sm max-w-sm mt-3 leading-relaxed animate-pulse">
                Transcribing handwriting, translating Latin abbreviations, and checking safety instructions...
              </p>
            </motion.div>
          ) : decodedData ? (
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 gap-5 overflow-y-auto max-h-[700px] auto-rows-fr pr-2 custom-scrollbar"
            >
              <BentoCard 
                icon={Pill} 
                title="Medicine Name" 
                content={decodedData.medicineName} 
                type="emerald" 
                colSpan="col-span-1 sm:col-span-2" 
              />
              
              <BentoCard 
                icon={ScanText} 
                title="Handwriting Transcription" 
                content={decodedData.handwritingTranscribed} 
                type="emerald" 
              />

              <BentoCard 
                icon={Activity} 
                title="Condition Treated" 
                content={decodedData.diseaseExplanation} 
                type="blue" 
              />

              <BentoCard 
                icon={Clock} 
                title="Dosage Timing" 
                content={decodedData.dosageTiming} 
                type="blue" 
                progress={95}
              />

              <BentoCard 
                icon={Utensils} 
                title="Food Relationship" 
                content={decodedData.beforeAfterFood} 
                type="blue" 
                progress={80}
              />

              <BentoCard 
                icon={Ban} 
                title="Dietary restrictions" 
                content={decodedData.foodRestrictions} 
                type="blue" 
              />

              <BentoCard 
                icon={AlertTriangle} 
                title="Potential Side Effects" 
                content={decodedData.sideEffects} 
                type="rose" 
              />

              <BentoCard 
                icon={ShieldAlert} 
                title="Drug Interaction Warning" 
                content={decodedData.drugInteractionWarning} 
                type="rose" 
                colSpan="col-span-1 sm:col-span-2"
              />
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-grow flex flex-col justify-between"
            >
              <div className="grid md:grid-cols-2 gap-5">
                
                <div className="p-5 glass-card flex gap-4 items-start hover:shadow-md transition-shadow cursor-default">
                  <div className="p-3 bg-primary text-white rounded-2xl shadow-sm shadow-primary/20 shrink-0">
                    <Pill size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide">Medicine Detection</h3>
                    <p className="text-xs text-gray-500 mt-2 leading-relaxed">Extracts and explains all standard pharmaceuticals & dosages.</p>
                  </div>
                </div>

                <div className="p-5 glass-card flex gap-4 items-start hover:shadow-md transition-shadow cursor-default">
                  <div className="p-3 bg-primary text-white rounded-2xl shadow-sm shadow-primary/20 shrink-0">
                    <ScanText size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide">Handwriting Read</h3>
                    <p className="text-xs text-gray-500 mt-2 leading-relaxed">Translates clinical abbreviations and hard-to-read clinical scribbles.</p>
                  </div>
                </div>

                <div className="p-5 glass-card flex gap-4 items-start hover:shadow-md transition-shadow cursor-default">
                  <div className="p-3 bg-blue-500 text-white rounded-2xl shadow-sm shadow-blue-500/20 shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide">Dosage Timing</h3>
                    <p className="text-xs text-gray-500 mt-2 leading-relaxed">Breaks down how often and at what times of day to administer details.</p>
                  </div>
                </div>

                <div className="p-5 glass-card flex gap-4 items-start hover:shadow-md transition-shadow cursor-default">
                  <div className="p-3 bg-rose-500 text-white rounded-2xl shadow-sm shadow-rose-500/20 shrink-0">
                    <ShieldAlert size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide">Safety & Conflicts</h3>
                    <p className="text-xs text-gray-500 mt-2 leading-relaxed">Flags potential adverse drug interactions and side effects.</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-5 flex gap-4 mt-8 backdrop-blur-sm">
                <Info className="text-blue-600 shrink-0 mt-0.5" size={20} />
                <p className="text-sm text-blue-900 leading-relaxed font-medium">
                  <strong>Clinical Note:</strong> The AI Decoder serves as an informational tool. Always check with your pharmacist or doctor before changing active medication schedules.
                </p>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}

export default Prescription;