import { useState } from "react";
import { 
  Eye, 
  EyeOff, 
  HeartPulse, 
  Loader2, 
  Check, 
  Brain, 
  ShieldCheck, 
  Sparkles, 
  Activity, 
  Lock, 
  Mail, 
  User, 
  AlertCircle,
  Dna,
  Stethoscope
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../config/supabase";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

function Auth() {
  const navigate = useNavigate();

const handleLogout = async () => {
  try {
    // Supabase session logout
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout error:", error);
    }

    // Local storage cleanup
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("patientId");

    // Go to actual Auth page
    navigate("/auth", { replace: true });

  } catch (error) {
    console.error("Logout failed:", error);
    navigate("/auth", { replace: true });
  }
};

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setErrorMessage(null);
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Password strength calculation
  const calculatePasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: "", color: "bg-gray-200" };
    let score = 0;
    if (pass.length >= 6) score++;
    if (pass.length >= 10) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    if (score <= 2) return { score: 33, label: "Weak", color: "bg-rose-500" };
    if (score <= 4) return { score: 66, label: "Moderate", color: "bg-amber-500" };
    return { score: 100, label: "Strong", color: "bg-emerald-500" };
  };

  const passStrength = calculatePasswordStrength(form.password);

const handleSubmit = async (e) => {
  e.preventDefault();
  setErrorMessage(null);

  if (!isLogin && form.password !== form.confirmPassword) {
    setErrorMessage(
      "Passwords do not match. Please verify both password fields."
    );
    return;
  }

  setIsLoading(true);

  try {
    if (isLogin) {
      // LOGIN
      const { data, error } = await supabase.auth.signInWithPassword({
        email: form.email,
        password: form.password,
      });

      if (error) {
        throw error;
      }

      console.log("LOGIN SUCCESS:", data);
      console.log("SESSION:", data.session);

      setIsSuccess(true);

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);

    } else {
      // SIGN UP
      const { data, error } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: {
          data: {
            name: form.name,
          },
        },
      });

      if (error) {
        throw error;
      }

      console.log("SIGNUP SUCCESS:", data);

      if (data.session) {
        setIsSuccess(true);

        setTimeout(() => {
          navigate("/dashboard");
        }, 1500);
      } else {
        setErrorMessage(
          "Account created! Please check your email to confirm your account."
        );
      }
    }
  } catch (err) {
    console.error("AUTH ERROR:", err);

    setErrorMessage(
      err.message || "Authentication failed. Please try again."
    );
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#fafcfa] text-gray-900 selection:bg-primary/30">
      
      {/* Dynamic Animated Ambient Background Orbs */}
      <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/15 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 animate-pulse-slow pointer-events-none" style={{ animationDelay: '1.5s' }} />

      {/* Floating Animated Icons in Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <motion.div 
          animate={{ y: [0, -25, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-16 left-20 text-primary"
        >
          <Dna size={48} />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 30, 0], rotate: [0, -12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-24 left-1/4 text-primary"
        >
          <Brain size={56} />
        </motion.div>
        <motion.div 
          animate={{ y: [0, -20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-1/3 right-24 text-primary"
        >
          <Sparkles size={40} />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 25, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-16 right-1/3 text-primary"
        >
          <Stethoscope size={44} />
        </motion.div>
      </div>

      {/* Fullscreen Success Ripple Overlay */}
      <AnimatePresence>
        {isSuccess && (
          <motion.div 
            className="fixed inset-0 z-50 flex flex-col items-center justify-center backdrop-blur-lg bg-primary/95 text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="w-24 h-24 rounded-3xl bg-white text-primary flex items-center justify-center shadow-2xl mb-6"
            >
              <HeartPulse className="w-14 h-14 animate-pulse text-primary" />
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl font-black tracking-tight"
            >
              Welcome to MediAI!
            </motion.h2>
            <p className="text-white/80 text-sm font-medium mt-2">Loading your clinical health portal...</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Split-Screen Glassmorphic Container */}
      <div className="w-full max-w-5xl mx-4 my-8 grid lg:grid-cols-12 gap-0 glass-panel rounded-[36px] overflow-hidden shadow-[0_25px_60px_rgba(91,127,68,0.18)] border border-white/80 relative z-10">
        
        {/* Left Panel: Hero & Live Medical Features (Hidden on mobile) */}
        <div className="hidden lg:flex lg:col-span-6 olive-gradient p-12 flex-col justify-between relative overflow-hidden text-gray-900">
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/20 rounded-full blur-3xl"></div>
          
          {/* Logo Brand */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary shadow-md">
              <HeartPulse size={26} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">MediAI</h2>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-primary bg-white/40 px-2 py-0.5 rounded-full">Multimodal Intelligence</span>
            </div>
          </div>

          {/* Animated Features Showcase */}
          <div className="relative z-10 space-y-6 my-auto py-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-3"
            >
              <span className="inline-flex items-center gap-1.5 bg-white/40 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold text-primary border border-white/60">
                <Sparkles size={14} /> Next-Gen Diagnostics
              </span>
              <h1 className="text-4xl font-black text-gray-900 leading-tight tracking-tight">
                Decipher Complex Health Records Instantly
              </h1>
              <p className="text-gray-600 text-sm leading-relaxed font-medium">
                Upload lab reports, compare chronological biomarker trends, and receive personalized nutritional protocols powered by multimodal clinical AI.
              </p>
            </motion.div>

            {/* Feature Cards Ticker */}
            <div className="space-y-3 pt-2">
              {[
                { title: "HIPAA-Grade Security", desc: "End-to-end encrypted medical data protection", icon: ShieldCheck },
                { title: "Biomarker Delta Mapping", desc: "Track chemical parameters across time", icon: Activity },
                { title: "Prescription OCR Decoder", desc: "Convert handwritten notes to digital advice", icon: Brain }
              ].map((feat, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + (idx * 0.1) }}
                  className="p-3.5 rounded-2xl bg-white/40 backdrop-blur-md border border-white/60 flex items-center gap-3.5 hover:bg-white/60 transition"
                >
                  <div className="w-9 h-9 rounded-xl bg-white text-primary flex items-center justify-center shrink-0 shadow-sm">
                    <feat.icon size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">{feat.title}</h4>
                    <p className="text-[11px] text-gray-600 font-medium">{feat.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Footer Metadata */}
          <div className="relative z-10 pt-4 border-t border-gray-900/10 flex justify-between items-center text-xs font-semibold text-gray-600">
            <span>© MediAI Health Systems</span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping"></span> Live Gateway
            </span>
          </div>
        </div>

        {/* Right Panel: Interactive Login / Signup Form */}
        <div className="lg:col-span-6 bg-white p-8 md:p-12 flex flex-col justify-center relative">
          
          <div className="max-w-md w-full mx-auto space-y-6">
            
            {/* Header Title */}
            <div>
              <h2 className="text-3xl font-black text-gray-900 tracking-tight">
                {isLogin ? "Welcome Back" : "Create Your Account"}
              </h2>
              <p className="text-xs text-gray-500 font-medium mt-1">
                {isLogin ? "Sign in to access your decoded health readouts and reports." : "Join MediAI to unlock multimodal clinical report analysis."}
              </p>
            </div>

            {/* Animated Tab Switcher */}
            <div className="bg-gray-100 p-1.5 rounded-2xl flex relative shadow-inner">
              <button
                type="button"
                onClick={() => { setIsLogin(true); setErrorMessage(null); }}
                className={`w-1/2 py-3 rounded-xl font-bold text-xs transition-all relative z-10 ${
                  isLogin ? "text-primary shadow-md" : "text-gray-500 hover:text-gray-900"
                }`}
              >
                {isLogin && (
                  <motion.div
                    layoutId="authTab"
                    className="absolute inset-0 bg-white rounded-xl shadow-md -z-10"
                    transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                  />
                )}
                <span>Sign In</span>
              </button>

              <button
                type="button"
                onClick={() => { setIsLogin(false); setErrorMessage(null); }}
                className={`w-1/2 py-3 rounded-xl font-bold text-xs transition-all relative z-10 ${
                  !isLogin ? "text-primary shadow-md" : "text-gray-500 hover:text-gray-900"
                }`}
              >
                {!isLogin && (
                  <motion.div
                    layoutId="authTab"
                    className="absolute inset-0 bg-white rounded-xl shadow-md -z-10"
                    transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                  />
                )}
                <span>Sign Up</span>
              </button>
            </div>

            {/* Error Notification Banner */}
            <AnimatePresence>
              {errorMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center gap-2.5 shadow-sm"
                >
                  <AlertCircle size={18} className="text-rose-600 shrink-0" />
                  <span>{errorMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <AnimatePresence mode="popLayout">
                {!isLogin && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-1"
                  >
                    <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Full Name</label>
                    <div className="relative">
                      <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        name="name"
                        required={!isLogin}
                        placeholder="Dr. Vaswati Mohanty"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-xs font-medium transition"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Email Address */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Email Address</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="vaswati@mediai.com"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-xs font-medium transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    required
                    placeholder="••••••••••••"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full pl-11 pr-11 py-3.5 rounded-2xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-xs font-medium transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {/* Password Strength Meter (Signup Mode) */}
                {!isLogin && form.password && (
                  <div className="pt-2 space-y-1">
                    <div className="flex justify-between items-center text-[10px] font-bold text-gray-400">
                      <span>Password Strength</span>
                      <span className={passStrength.color.replace('bg-', 'text-')}>{passStrength.label}</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${passStrength.score}%` }}
                        className={`h-full ${passStrength.color} transition-all duration-300`}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm Password (Signup Mode) */}
              <AnimatePresence mode="popLayout">
                {!isLogin && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-1"
                  >
                    <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Confirm Password</label>
                    <div className="relative">
                      <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="password"
                        name="confirmPassword"
                        required={!isLogin}
                        placeholder="••••••••••••"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-xs font-medium transition"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Remember Me / Forgot Password */}
              {isLogin && (
                <div className="flex justify-between items-center px-1 pt-1">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <div className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors ${rememberMe ? 'bg-primary border-primary' : 'border-gray-300 group-hover:border-primary'}`}>
                      {rememberMe && <Check size={12} className="text-white" />}
                    </div>
                    <input 
                      type="checkbox" 
                      className="hidden" 
                      checked={rememberMe} 
                      onChange={() => setRememberMe(!rememberMe)} 
                    />
                    <span className="text-xs text-gray-600 font-medium">Remember session</span>
                  </label>
                  <Link
  to="/forgot-password"
  className="text-xs font-bold text-primary hover:text-secondary transition"
>
  Forgot Password?
</Link>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || isSuccess}
                className="w-full py-4 rounded-2xl text-white font-bold bg-primary hover:bg-secondary transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/25 disabled:opacity-70 disabled:cursor-not-allowed text-sm cursor-pointer mt-4"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processing Gateway Credentials...</span>
                  </>
                ) : isSuccess ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Verified! Redirecting...</span>
                  </>
                ) : (
                  <span>{isLogin ? "Sign In to Health Portal" : "Complete Registration"}</span>
                )}
              </button>

            </form>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Auth;