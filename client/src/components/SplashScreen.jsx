import { motion } from "framer-motion";
import { HeartPulse } from "lucide-react";
import { useEffect } from "react";

function SplashScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onFinish) onFinish();
    }, 2800);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#f8fbf5] via-[#e5f0dc] to-[#b8d79f]"
    >
      {/* Background Blur */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-green-300/30 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-lime-300/30 rounded-full blur-[150px]" />

      {/* Floating dots */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-white rounded-full opacity-70"
          initial={{
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 50,
          }}
          animate={{
            y: -100,
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 5,
          }}
        />
      ))}

      <div className="flex flex-col items-center">
        {/* Logo */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
          }}
          className="w-24 h-24 rounded-full bg-gradient-to-r from-[#5B7F44] to-[#A1BE70] flex items-center justify-center shadow-2xl"
        >
          <HeartPulse size={46} className="text-white" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-5xl font-black text-[#365229]"
        >
          MediAI
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-2 text-[#56734A]"
        >
          AI Powered Healthcare
        </motion.p>

        {/* Progress Bar */}
        <div className="w-64 h-2 bg-white/50 rounded-full mt-10 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.3 }}
            className="h-full bg-gradient-to-r from-[#5B7F44] to-[#A1BE70]"
          />
        </div>

        <p className="mt-4 text-[#56734A] text-sm">
          Initializing AI Engine...
        </p>
      </div>
    </motion.div>
  );
}

export default SplashScreen;