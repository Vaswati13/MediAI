import { useState, useEffect, useRef } from "react";
import axios from "axios";
import {
  MessageCircle,
  X,
  Send,
  Loader2,
  Bot,
  User,
  Volume2,
  VolumeX,
  RefreshCw,
  Globe,
  Mic,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Localized resources
const LOCALIZED_CONTENT = {
  English: {
    greeting: "Hello! I am MediAI assistant. How can I help you today?",
    placeholder: "Type your health query...",
    suggestions: [
      "Check Symptoms 🌡️",
      "Understand My Report 📄",
      "Diet Suggestions 🍎",
    ],
    disclaimer: "Disclaimer: This is for informational purposes only. Please consult your doctor for medical advice.",
  },
  Hindi: {
    greeting: "नमस्ते! मैं मेडी-एआई सहायक हूँ। आज मैं आपकी क्या मदद कर सकता हूँ?",
    placeholder: "अपनी स्वास्थ्य समस्या लिखें...",
    suggestions: [
      "लक्षणों की जाँच करें 🌡️",
      "मेरी रिपोर्ट समझाएं 📄",
      "आहार सुझाव 🍎",
    ],
    disclaimer: "अस्वीकरण: यह केवल सूचनात्मक उद्देश्यों के लिए है। कृपया चिकित्सकीय सलाह के लिए अपने डॉक्टर से संपर्क करें।",
  },
  Odia: {
    greeting: "ନମସ୍କାର! ମୁଁ ମେଡି-ଏଆଇ ସହାୟକ। ଆଜି ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?",
    placeholder: "ଆପଣଙ୍କର ସ୍ୱାସ୍ଥ୍ୟ ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ...",
    suggestions: [
      "ଲକ୍ଷଣ ଯାଞ୍ଚ କରନ୍ତୁ 🌡️",
      "ମୋର ରିପୋର୍ଟ ବୁଝାନ୍ତୁ 📄",
      "ଖାଦ୍ୟ ପରାମର୍ଶ 🍎",
    ],
    disclaimer: "ଘୋଷଣା: ଏହା କେବଳ ସୂଚନା ପ୍ରଦାନ ପାଇଁ। ଚିକିତ୍ସା ପରାମର୍ଶ ପାଇଁ ଦୟାକରି ଆପଣଙ୍କ ଡାକ୍ତରଙ୍କ ସହିତ ପରାମର୍ଶ କରନ୍ତୁ।",
  },
};

const renderFormattedText = (text) => {
  if (!text) return null;
  const lines = text.split("\n");
  return lines.map((line, idx) => {
    const cleanLine = line.trim();
    if (!cleanLine) return <div key={idx} className="h-1.5" />;

    if (cleanLine.startsWith("### ")) {
      return (
        <h4 key={idx} className="font-bold text-gray-900 text-sm mt-3 mb-1 border-b border-gray-100 pb-1">
          {cleanLine.replace(/^###\s+/, "")}
        </h4>
      );
    }

    const parts = cleanLine.split(/(\*\*.*?\*\*)/g);
    const renderedLine = parts.map((part, pIdx) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={pIdx} className="font-bold text-gray-900">{part.slice(2, -2)}</strong>;
      }
      return part;
    });

    if (cleanLine.startsWith("- ") || cleanLine.startsWith("* ")) {
      const bulletContent = parts.map((part, pIdx) => {
        let textPart = part;
        if (pIdx === 0 && (textPart.startsWith("- ") || textPart.startsWith("* "))) {
          textPart = textPart.substring(2);
        }
        if (textPart.startsWith("**") && textPart.endsWith("**")) {
          return <strong key={pIdx} className="font-bold text-gray-900">{textPart.slice(2, -2)}</strong>;
        }
        return textPart;
      });

      return (
        <div key={idx} className="flex items-start gap-2 my-1 pl-1">
          <span className="text-primary font-bold">•</span>
          <div className="flex-1">{bulletContent}</div>
        </div>
      );
    }

    return (
      <p key={idx} className="my-1 leading-relaxed">
        {renderedLine}
      </p>
    );
  });
};

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState("English");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(null); // stores message ID currently speaking
  const [isListening, setIsListening] = useState(false); // voice placeholder state

  const messagesEndRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);

  useEffect(() => {
    const handleToggle = () => setIsOpen(true);
    window.addEventListener("toggle-chatbot", handleToggle);
    return () => window.removeEventListener("toggle-chatbot", handleToggle);
  }, []);

  // Load initial greeting or translate greeting if history is only the greeting
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "welcome",
          sender: "bot",
          text: LOCALIZED_CONTENT[language].greeting,
        },
      ]);
    } else if (messages.length === 1 && messages[0].id === "welcome") {
      setMessages([
        {
          id: "welcome",
          sender: "bot",
          text: LOCALIZED_CONTENT[language].greeting,
        },
      ]);
    }
  }, [language]);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  // Stop speaking when chat is closed
  useEffect(() => {
    if (!isOpen && synthRef.current) {
      synthRef.current.cancel();
      setIsSpeaking(null);
    }
  }, [isOpen]);

  const handleSend = async (textToSend) => {
    const messageText = textToSend || input;
    if (!messageText.trim()) return;

    if (!textToSend) setInput("");

    // Add user message
    const userMsg = {
      id: Date.now().toString(),
      sender: "user",
      text: messageText,
    };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      // Get active patient from storage or default
      const userStr = localStorage.getItem("user");
      let patientId = "bdeb9c4e-2af9-421f-8f65-de3a1ed9f99a";
      if (userStr) {
        try {
          const u = JSON.parse(userStr);
          if (u && u.id) patientId = u.id;
        } catch (_) {}
      }

      // Format previous history for Gemini API Integration
      const history = messages
        .filter((msg) => msg.id !== "welcome")
        .map((msg) => ({
          role: msg.sender === "user" ? "user" : "model",
          text: msg.text,
        }));

      const res = await axios.post(
  `${import.meta.env.VITE_API_URL}/analysis/chat`,
   {
        message: messageText,
        language: language,
        history: history,
        patientId: patientId,
      });

      if (res.data && res.data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            sender: "bot",
            text: res.data.reply,
          },
        ]);
      } else {
        throw new Error("Invalid server reply format");
      }
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: "bot",
          text:
            language === "Hindi"
              ? "त्रुटि: उत्तर प्राप्त करने में विफल। कृपया पुन: प्रयास करें।"
              : language === "Odia"
              ? "ତ୍ରୁଟି: ଉତ୍ତର ପାଇବାରେ ବିଫଳ ହେଲା। ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।"
              : "Error: Failed to fetch reply. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSpeak = (msgId, text) => {
    if (!synthRef.current) return;

    if (isSpeaking === msgId) {
      synthRef.current.cancel();
      setIsSpeaking(null);
      return;
    }

    synthRef.current.cancel(); // Stop any current speech
    
    // Clean text from emojis / markdown symbols for speech synthesis
    const cleanedText = text
      .replace(/[\*\_\[\]\#\(\)\`\-]/g, "")
      .replace(/Disclaimer:[\s\S]*$/gi, "")
      .replace(/अस्वीकरण:[\s\S]*$/gi, "")
      .replace(/ଘୋଷଣା:[\s\S]*$/gi);

    const utterance = new SpeechSynthesisUtterance(cleanedText);
    
    // Choose appropriate voice language code
    if (language === "Hindi") {
      utterance.lang = "hi-IN";
    } else if (language === "Odia") {
      utterance.lang = "or-IN";
    } else {
      utterance.lang = "en-US";
    }

    utterance.onend = () => {
      setIsSpeaking(null);
    };

    utterance.onerror = () => {
      setIsSpeaking(null);
    };

    setIsSpeaking(msgId);
    synthRef.current.speak(utterance);
  };

  const resetChat = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    setIsSpeaking(null);
    setMessages([
      {
        id: "welcome",
        sender: "bot",
        text: LOCALIZED_CONTENT[language].greeting,
      },
    ]);
  };

  // Voice Search Mic placeholder trigger
  const handleMicTrigger = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      setInput("Clinical health assessment query");
    }, 2000);
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full flex items-center justify-center text-white shadow-2xl transition-colors duration-300 cursor-pointer overflow-hidden group ${
          isOpen
            ? "bg-rose-500 hover:bg-rose-600 shadow-rose-500/30"
            : "bg-primary hover:bg-secondary shadow-primary/40"
        }`}
      >
        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        {isOpen ? (
          <X size={26} className="relative z-10" />
        ) : (
          <div className="relative z-10 flex items-center justify-center">
            <MessageCircle size={26} />
            <Sparkles size={12} className="absolute -top-1 -right-2 text-yellow-300 animate-pulse" />
          </div>
        )}
      </motion.button>

      {/* Chat Drawer Popup Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20, transformOrigin: "bottom right" }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-28 right-6 z-50 w-96 max-w-[calc(100vw-2rem)] h-[600px] max-h-[calc(100vh-8rem)] glass-panel shadow-2xl shadow-primary/10 flex flex-col overflow-hidden border border-white/60"
          >
            {/* Header */}
            <div className="bg-primary/5 border-b border-primary/10 p-5 flex justify-between items-center shrink-0 backdrop-blur-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
              
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center border border-primary/10">
                  <Bot size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-black text-gray-900 text-base tracking-tight">MediAI Companion</h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse"></span>
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">AI Assistant Active</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2 relative z-10">
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 180 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={resetChat}
                  title="Reset Conversation"
                  className="w-8 h-8 rounded-full bg-white text-gray-400 hover:text-primary hover:shadow-sm flex items-center justify-center transition-all cursor-pointer border border-gray-100"
                >
                  <RefreshCw size={14} />
                </motion.button>
              </div>
            </div>

            {/* Translation Selection Tabs */}
            <div className="bg-white/50 border-b border-gray-100 px-4 py-3 flex items-center justify-between shrink-0 backdrop-blur-sm">
              <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider flex items-center gap-1.5">
                <Globe size={12} /> Dialect
              </span>
              <div className="flex gap-1.5 bg-gray-100/50 p-1 rounded-xl">
                {["English", "Hindi", "Odia"].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`text-[10px] px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                      language === lang
                        ? "bg-white text-primary shadow-sm ring-1 ring-black/5"
                        : "text-gray-500 hover:text-gray-900 hover:bg-gray-200/50"
                    }`}
                  >
                    {lang === "Hindi" ? "हिंदी" : lang === "Odia" ? "ଓଡ଼ିଆ" : "English"}
                  </button>
                ))}
              </div>
            </div>

            {/* Conversation Messages Feed */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-soft-bg/30 custom-scrollbar scroll-smooth">
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.2 }}
                    key={msg.id}
                    className={`flex items-end gap-3 max-w-[85%] ${
                      msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                    }`}
                  >
                    {/* Character Avatar */}
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-sm border ${
                        msg.sender === "user"
                          ? "bg-primary text-white border-primary/20"
                          : "bg-white text-primary border-gray-100"
                      }`}
                    >
                      {msg.sender === "user" ? <User size={14} /> : <Bot size={14} />}
                    </div>

                    {/* Chat Bubble with dynamic tail styling */}
                    <div className="relative group max-w-full">
                      <div
                        className={`p-4 rounded-[20px] text-sm leading-relaxed font-medium shadow-sm border ${
                          msg.sender === "user"
                            ? "bg-primary text-white border-primary/20 rounded-br-sm"
                            : "bg-white text-gray-800 border-gray-100/80 rounded-bl-sm"
                        }`}
                      >
                        <div>{renderFormattedText(msg.text)}</div>
                      </div>
                      
                      {/* Audio Narration Controls */}
                      {msg.sender === "bot" && synthRef.current && (
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleSpeak(msg.id, msg.text)}
                          className="absolute -right-10 bottom-2 w-8 h-8 bg-white hover:bg-gray-50 border border-gray-100 rounded-full text-primary opacity-0 group-hover:opacity-100 transition-all shadow-sm flex items-center justify-center cursor-pointer"
                          title={isSpeaking === msg.id ? "Stop Reading" : "Read Aloud"}
                        >
                          {isSpeaking === msg.id ? (
                            <VolumeX size={14} className="animate-pulse" />
                          ) : (
                            <Volume2 size={14} />
                          )}
                        </motion.button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Loader Typing animation */}
              {loading && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-end gap-3 max-w-[85%]"
                >
                  <div className="w-8 h-8 rounded-xl bg-white border border-gray-100 text-primary flex items-center justify-center shadow-sm shrink-0">
                    <Bot size={14} />
                  </div>
                  <div className="bg-white border border-gray-100/80 p-4 rounded-[20px] rounded-bl-sm flex items-center gap-3 shadow-sm">
                    <div className="flex items-center gap-1.5 py-1">
                      <motion.span animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 bg-primary/60 rounded-full"></motion.span>
                      <motion.span animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-primary/60 rounded-full"></motion.span>
                      <motion.span animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-primary/60 rounded-full"></motion.span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Analyzing...</span>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestion buttons */}
            {messages.length === 1 && !loading && (
              <div className="px-5 py-3 bg-white/80 backdrop-blur-md border-t border-gray-100 flex flex-wrap gap-2 shrink-0">
                {LOCALIZED_CONTENT[language].suggestions.map((sug) => (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    key={sug}
                    onClick={() => handleSend(sug)}
                    className="text-xs bg-white hover:bg-soft-bg text-primary border border-primary/20 px-4 py-2 rounded-xl transition-colors font-bold shadow-sm cursor-pointer"
                  >
                    {sug}
                  </motion.button>
                ))}
              </div>
            )}

            {/* Disclaimer Text */}
            <div className="px-5 text-[9px] text-gray-400 bg-white leading-tight py-2 border-t border-gray-100 shrink-0 text-center select-none font-medium">
              {LOCALIZED_CONTENT[language].disclaimer}
            </div>

            {/* Message Input Controls */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-4 bg-white border-t border-gray-100 flex gap-3 items-center shrink-0 rounded-b-[24px]"
            >
              {/* Mic / Voice query placeholder */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={handleMicTrigger}
                className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all cursor-pointer shadow-sm ${
                  isListening 
                    ? "bg-rose-50 border-rose-200 text-rose-500 animate-pulse border" 
                    : "bg-gray-50 border border-gray-100 text-gray-400 hover:text-primary hover:border-primary/20"
                }`}
                title="Voice Query (Placeholder)"
              >
                <Mic size={18} />
              </motion.button>

              <div className="flex-1 relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={loading}
                  placeholder={LOCALIZED_CONTENT[language].placeholder}
                  className="w-full border border-gray-200 rounded-2xl px-4 py-3.5 pr-12 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-gray-50/50 hover:bg-gray-50 focus:bg-white disabled:opacity-50 transition-all placeholder:text-gray-400"
                />
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="absolute right-1.5 top-1.5 bottom-1.5 w-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-sm disabled:opacity-40 disabled:scale-100 disabled:cursor-not-allowed transition-all cursor-pointer"
                >
                  <Send size={16} className="-ml-0.5" />
                </motion.button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Chatbot;
