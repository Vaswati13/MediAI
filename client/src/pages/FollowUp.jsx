import { useState, useEffect } from "react";
import axios from "axios";
import { getReports } from "../api/reportApi";

import {
  Calendar,
  Pill,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Stethoscope,
  CheckSquare,
  Square,
  Sparkles,
  ChevronRight,
  CalendarDays,
  Heart,
  Info,
  X,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

function FollowUp() {
  const patientId = "bdeb9c4e-2af9-421f-8f65-de3a1ed9f99a";

  // =========================
  // TAB
  // =========================

  const [activeTab, setActiveTab] = useState("daily");

  // =========================
  // APPOINTMENT
  // =========================

  const [appointment, setAppointment] = useState({
    date: "10 Aug 2026",
    time: "11:00 AM",
    doctor: "Dr. Sharma",
  });

  const [isEditingAppt, setIsEditingAppt] = useState(false);

  const [apptForm, setApptForm] = useState({
    date: "10 Aug 2026",
    time: "11:00 AM",
    doctor: "Dr. Sharma",
  });

  // =========================
  // MEDICINES
  // =========================

  const [medicines, setMedicines] = useState({
    morning: {
      name: "Augmentin 625",
      taken: false,
    },
    afternoon: {
      name: "Vitamin C",
      taken: false,
    },
    night: {
      name: "Dolo 650",
      taken: false,
    },
  });

  const [snoozedMessage, setSnoozedMessage] = useState(null);

  // =========================
  // TEST MODAL
  // =========================

  const [showTestModal, setShowTestModal] = useState(false);

  // =========================
  // AI SUGGESTIONS
  // =========================

  const [aiSuggestions, setAiSuggestions] = useState([
    "Repeat CBC test after 15 days to monitor platelet trends.",
    "Drink more water to improve hydration.",
    "Continue a balanced iron-rich diet including spinach, lentils and other nutrient-rich foods.",
  ]);

  const [loadingSuggestions, setLoadingSuggestions] = useState(false);

  // =========================
  // SYMPTOMS
  // =========================

  const [symptoms, setSymptoms] = useState({
    Fever: false,
    Headache: false,
    Fatigue: false,
    Vomiting: false,
    Cough: false,
  });

  const [temperature, setTemperature] = useState(98.6);

  const [symptomAnalysis, setSymptomAnalysis] = useState(null);

  const [loadingSymptomAnalysis, setLoadingSymptomAnalysis] =
    useState(false);

  // =========================
  // DAILY CHECKLIST
  // =========================

  const [checklist, setChecklist] = useState({
    water: false,
    walk: false,
    sleep: false,
  });

  // =========================
  // FETCH AI RECOMMENDATIONS
  // =========================

  useEffect(() => {
    const fetchAiRecs = async () => {
      try {
        setLoadingSuggestions(true);

        const reports = await getReports(patientId);

        if (reports && reports.length > 0) {
          const latestReport = reports[0];

          const res = await axios.post(
            `${import.meta.env.VITE_API_URL}/analysis/${latestReport.id}`,
            {}
          );

          if (res.data.success && res.data.analysis) {
            const ana = res.data.analysis;

            const recs = [];

            if (ana.follow_up) {
              recs.push(ana.follow_up);
            }

            if (ana.diet && ana.diet.length > 0) {
              recs.push(ana.diet[0]);
            }

            if (ana.lifestyle && ana.lifestyle.length > 0) {
              recs.push(ana.lifestyle[0]);
            }

            if (recs.length > 0) {
              setAiSuggestions(recs);
            }
          }
        }
      } catch (err) {
        console.error(
          "Failed to load live AI recommendations:",
          err
        );
      } finally {
        setLoadingSuggestions(false);
      }
    };

    fetchAiRecs();
  }, []);

  // =========================
  // MEDICINE HELPERS
  // =========================

  const allMedsTaken =
    medicines.morning.taken &&
    medicines.afternoon.taken &&
    medicines.night.taken;

  const toggleMedicine = (time) => {
    setMedicines((prev) => ({
      ...prev,
      [time]: {
        ...prev[time],
        taken: !prev[time].taken,
      },
    }));
  };

  const handleMarkAllMedsTaken = () => {
    setMedicines({
      morning: {
        ...medicines.morning,
        taken: true,
      },
      afternoon: {
        ...medicines.afternoon,
        taken: true,
      },
      night: {
        ...medicines.night,
        taken: true,
      },
    });
  };

  const handleSnoozeMeds = () => {
    setSnoozedMessage("Medicines snoozed for 15 minutes.");

    setTimeout(() => {
      setSnoozedMessage(null);
    }, 5000);
  };

  // =========================
  // DAILY PROGRESS
  // =========================

  const calculateProgress = () => {
    let progress = 60;

    if (medicines.morning.taken) {
      progress += 5;
    }

    if (medicines.afternoon.taken) {
      progress += 5;
    }

    if (medicines.night.taken) {
      progress += 5;
    }

    if (checklist.water) {
      progress += 5;
    }

    if (checklist.walk) {
      progress += 10;
    }

    if (checklist.sleep) {
      progress += 10;
    }

    return Math.min(progress, 100);
  };

  const currentProgress = calculateProgress();

  // =========================
  // CHECKLIST
  // =========================

  const toggleChecklist = (item) => {
    setChecklist((prev) => ({
      ...prev,
      [item]: !prev[item],
    }));
  };

  // =========================
  // SYMPTOMS
  // =========================

  const toggleSymptom = (symptomName) => {
    setSymptoms((prev) => {
      const next = {
        ...prev,
        [symptomName]: !prev[symptomName],
      };

      if (symptomName === "Fever" && !next.Fever) {
        setTemperature(98.6);
      }

      return next;
    });
  };

  // =========================
  // AI SYMPTOM ANALYSIS
  // =========================

  const handleAnalyzeSymptoms = async () => {
    const activeSymptoms = Object.keys(symptoms).filter(
      (key) => symptoms[key]
    );

    if (symptoms.Fever) {
      activeSymptoms.push(`Fever (${temperature}°F)`);
    }

    if (activeSymptoms.length === 0) {
      setSymptomAnalysis(
        "Please select at least one symptom to analyze."
      );
      return;
    }

    try {
      setLoadingSymptomAnalysis(true);
      setSymptomAnalysis(null);

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/analysis/symptoms`,
        {
          symptoms: activeSymptoms,
          patientId,
        }
      );

      if (res.data.success) {
        setSymptomAnalysis(res.data.analysis);
      } else {
        setSymptomAnalysis(
          "Symptom checker failed. Please try again."
        );
      }
    } catch (err) {
      console.error(err);

      setSymptomAnalysis(
        "Failed to connect to the symptom analyzer."
      );
    } finally {
      setLoadingSymptomAnalysis(false);
    }
  };

  const isEmergency =
    symptoms.Fever && temperature > 102;

  // =========================
  // APPOINTMENT
  // =========================

  const saveAppointment = (e) => {
    e.preventDefault();

    setAppointment({
      ...apptForm,
    });

    setIsEditingAppt(false);
  };

  // =========================
  // ANIMATION
  // =========================

  const containerVariants = {
    hidden: {
      opacity: 0,
    },

    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },

    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  // =========================
  // RETURN
  // =========================

  return (
    <motion.div
      className="space-y-8 pb-10"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* =====================================================
          HEADER
      ===================================================== */}

      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-[32px] glass-panel p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

        <div className="max-w-2xl relative z-10 space-y-2">
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 flex items-center gap-3 tracking-tight">
            <Stethoscope
              className="text-primary"
              size={32}
            />

            Clinical Follow-Up
          </h1>

          <p className="text-gray-500 text-sm md:text-base font-medium leading-relaxed max-w-xl">
            Stay on top of your recovery timeline. Track
            symptoms, complete daily checklist goals, schedule
            doctor checkups, and review personalized advice.
          </p>
        </div>

        {/* Recovery Progress */}

        <div className="olive-gradient text-white rounded-[32px] p-8 shadow-[0_20px_50px_rgba(91,127,68,0.15)] relative overflow-hidden min-w-[300px]">
          <div className="flex justify-between items-center mb-3">
            <span className="font-bold text-sm tracking-wide flex items-center gap-2 uppercase">
              <Activity size={16} />

              Recovery Index
            </span>

            <span className="text-[10px] font-black bg-white/20 px-2.5 py-1 rounded-full uppercase backdrop-blur-sm border border-white/20">
              {currentProgress >= 90
                ? "Excellent"
                : currentProgress >= 75
                ? "Improving"
                : "Stable"}
            </span>
          </div>

          <div className="flex items-center gap-4 mt-2">
            <div className="flex-1 bg-white/20 h-3 rounded-full overflow-hidden border border-white/10 shadow-inner">
              <motion.div
                initial={{
                  width: 0,
                }}
                animate={{
                  width: `${currentProgress}%`,
                }}
                transition={{
                  duration: 1,
                  delay: 0.5,
                }}
                className="bg-white h-full relative"
              >
                <div className="absolute inset-0 bg-white/30 animate-pulse" />
              </motion.div>
            </div>

            <span className="font-black text-xl text-white tracking-tight shrink-0">
              {currentProgress}%
            </span>
          </div>
        </div>
      </motion.div>

      {/* =====================================================
          EMERGENCY ALERT
      ===================================================== */}

      <AnimatePresence>
        {isEmergency && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              height: "auto",
              scale: 1,
            }}
            exit={{
              opacity: 0,
              height: 0,
              scale: 0.9,
            }}
            className="bg-gradient-to-r from-rose-600 to-rose-500 border border-rose-500 rounded-3xl p-6 text-white shadow-xl shadow-rose-500/30 flex items-start gap-4 relative overflow-hidden"
          >
            <AlertTriangle
              className="shrink-0 animate-bounce mt-1 relative z-10"
              size={28}
            />

            <div className="relative z-10">
              <h3 className="font-black text-xl tracking-tight">
                🚨 Severe Health Warning
              </h3>

              <p className="text-rose-100 text-sm mt-2 leading-relaxed font-semibold">
                Your temperature is registered above
                102°F. Please consult {appointment.doctor}{" "}
                immediately or contact emergency medical
                services.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================
          TABS
      ===================================================== */}

      <motion.div
        variants={itemVariants}
        className="glass-panel p-1.5 flex gap-2 overflow-x-auto shadow-sm rounded-2xl w-fit"
      >
        {/* DAILY */}

        <button
          onClick={() => setActiveTab("daily")}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 shrink-0 cursor-pointer ${
            activeTab === "daily"
              ? "bg-primary text-white shadow-md shadow-primary/25"
              : "text-gray-500 hover:text-gray-900 hover:bg-soft-bg"
          }`}
        >
          <Pill size={18} />

          <span>Daily Routine & Meds</span>
        </button>

        {/* SYMPTOMS */}

        <button
          onClick={() => setActiveTab("symptoms")}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 shrink-0 cursor-pointer ${
            activeTab === "symptoms"
              ? "bg-primary text-white shadow-md shadow-primary/25"
              : "text-gray-500 hover:text-gray-900 hover:bg-soft-bg"
          }`}
        >
          <Activity size={18} />

          <span>Symptom Tracker</span>
        </button>

        {/* SCHEDULE */}

        <button
          onClick={() => setActiveTab("schedule")}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 shrink-0 cursor-pointer ${
            activeTab === "schedule"
              ? "bg-primary text-white shadow-md shadow-primary/25"
              : "text-gray-500 hover:text-gray-900 hover:bg-soft-bg"
          }`}
        >
          <CalendarDays size={18} />

          <span>Schedule & Clinical Suggestions</span>
        </button>
      </motion.div>

      {/* =====================================================
          TAB CONTENT
      ===================================================== */}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative min-h-[500px]">
        <AnimatePresence mode="wait">

          {/* =================================================
              DAILY TAB
          ================================================= */}

          {activeTab === "daily" && (
            <motion.div
              key="daily"
              initial={{
                opacity: 0,
                x: -20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: 20,
              }}
              transition={{
                duration: 0.3,
              }}
              className="col-span-12 grid grid-cols-1 md:grid-cols-12 gap-8"
            >
              {/* MEDICINES */}

              <div className="md:col-span-7 glass-panel p-8 space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <Pill
                      className="text-primary"
                      size={20}
                    />

                    Medicine Reminders
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Tap a scheduled slot to mark the medicine
                    as taken.
                  </p>
                </div>

                <div className="space-y-4">

                  {/* MORNING */}

                  <motion.div
                    whileHover={{
                      scale: 1.02,
                    }}
                    whileTap={{
                      scale: 0.98,
                    }}
                    onClick={() =>
                      toggleMedicine("morning")
                    }
                    className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex justify-between items-center group ${
                      medicines.morning.taken
                        ? "bg-primary/5 border-primary/20 text-gray-900 shadow-sm"
                        : "bg-white border-gray-100 hover:bg-soft-bg hover:border-gray-200 text-gray-700 shadow-sm"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-2xl bg-amber-100/80 p-2.5 rounded-xl shrink-0">
                        ☀
                      </span>

                      <div>
                        <h4 className="font-bold text-xs uppercase tracking-wide text-gray-500">
                          Morning Dose
                        </h4>

                        <p
                          className={`text-base mt-1 font-bold ${
                            medicines.morning.taken
                              ? "line-through text-gray-400"
                              : "text-gray-900"
                          }`}
                        >
                          {medicines.morning.name}
                        </p>
                      </div>
                    </div>

                    {medicines.morning.taken ? (
                      <CheckCircle2
                        className="text-primary"
                        size={24}
                      />
                    ) : (
                      <div className="w-6 h-6 rounded-full border-2 border-gray-200 group-hover:border-primary/50" />
                    )}
                  </motion.div>

                  {/* AFTERNOON */}

                  <motion.div
                    whileHover={{
                      scale: 1.02,
                    }}
                    whileTap={{
                      scale: 0.98,
                    }}
                    onClick={() =>
                      toggleMedicine("afternoon")
                    }
                    className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex justify-between items-center group ${
                      medicines.afternoon.taken
                        ? "bg-primary/5 border-primary/20 text-gray-900 shadow-sm"
                        : "bg-white border-gray-100 hover:bg-soft-bg hover:border-gray-200 text-gray-700 shadow-sm"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-2xl bg-blue-100/80 p-2.5 rounded-xl shrink-0">
                        🌤
                      </span>

                      <div>
                        <h4 className="font-bold text-xs uppercase tracking-wide text-gray-500">
                          Afternoon Dose
                        </h4>

                        <p
                          className={`text-base mt-1 font-bold ${
                            medicines.afternoon.taken
                              ? "line-through text-gray-400"
                              : "text-gray-900"
                          }`}
                        >
                          {medicines.afternoon.name}
                        </p>
                      </div>
                    </div>

                    {medicines.afternoon.taken ? (
                      <CheckCircle2
                        className="text-primary"
                        size={24}
                      />
                    ) : (
                      <div className="w-6 h-6 rounded-full border-2 border-gray-200 group-hover:border-primary/50" />
                    )}
                  </motion.div>

                  {/* NIGHT */}

                  <motion.div
                    whileHover={{
                      scale: 1.02,
                    }}
                    whileTap={{
                      scale: 0.98,
                    }}
                    onClick={() => toggleMedicine("night")}
                    className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex justify-between items-center group ${
                      medicines.night.taken
                        ? "bg-primary/5 border-primary/20 text-gray-900 shadow-sm"
                        : "bg-gray-900 border-gray-800 text-white shadow-md"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-2xl bg-white/10 p-2.5 rounded-xl shrink-0">
                        🌙
                      </span>

                      <div>
                        <h4 className="font-bold text-xs uppercase tracking-wide text-gray-400">
                          Night Dose
                        </h4>

                        <p
                          className={`text-base mt-1 font-bold ${
                            medicines.night.taken
                              ? "line-through text-gray-500"
                              : "text-white"
                          }`}
                        >
                          {medicines.night.name}
                        </p>
                      </div>
                    </div>

                    {medicines.night.taken ? (
                      <CheckCircle2
                        className="text-primary"
                        size={24}
                      />
                    ) : (
                      <div className="w-6 h-6 rounded-full border-2 border-gray-600" />
                    )}
                  </motion.div>
                </div>

                {/* SNOOZE MESSAGE */}

                <AnimatePresence>
                  {snoozedMessage && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        y: -10,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        y: -10,
                      }}
                      className="bg-amber-50 border border-amber-100 text-amber-800 text-sm px-5 py-3 rounded-xl font-semibold text-center"
                    >
                      {snoozedMessage}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* BUTTONS */}

                <div className="grid grid-cols-2 gap-4 mt-6">
                  <button
                    onClick={handleMarkAllMedsTaken}
                    disabled={allMedsTaken}
                    className="bg-primary hover:bg-secondary disabled:opacity-50 text-white font-bold py-4 rounded-xl text-sm transition-colors shadow-md flex justify-center items-center gap-2 cursor-pointer"
                  >
                    <CheckCircle2 size={18} />

                    Mark All Taken
                  </button>

                  <button
                    onClick={handleSnoozeMeds}
                    className="glass-card hover:bg-soft-bg text-gray-700 font-bold py-4 rounded-xl text-sm transition-colors cursor-pointer"
                  >
                    ⏰ Snooze reminders
                  </button>
                </div>
              </div>

              {/* DAILY CHECKLIST */}

              <div className="md:col-span-5 glass-panel p-8 space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <CheckCircle2
                      className="text-primary"
                      size={20}
                    />

                    Daily Routine Checklist
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Complete daily goals to accelerate
                    clinical recovery.
                  </p>
                </div>

                <div className="space-y-4">

                  {/* MEDICINE */}

                  <div
                    className={`p-5 rounded-2xl border flex items-center justify-between text-sm ${
                      allMedsTaken
                        ? "bg-primary/5 border-primary/20 text-gray-900"
                        : "bg-gray-50/50 border-gray-100 text-gray-500"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2
                        size={20}
                        className={
                          allMedsTaken
                            ? "text-primary"
                            : "text-gray-300"
                        }
                      />

                      <span>Medicines Intake</span>
                    </div>

                    <span className="text-[10px] font-black px-3 py-1 rounded-full uppercase bg-gray-100 text-gray-500">
                      {allMedsTaken
                        ? "Completed"
                        : "Pending"}
                    </span>
                  </div>

                  {/* WATER */}

                  <motion.div
                    whileHover={{
                      scale: 1.01,
                    }}
                    onClick={() =>
                      toggleChecklist("water")
                    }
                    className={`p-5 rounded-2xl border flex items-center justify-between text-sm cursor-pointer ${
                      checklist.water
                        ? "bg-primary/5 border-primary/20 text-gray-900"
                        : "bg-white border-gray-100 hover:bg-soft-bg text-gray-600"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {checklist.water ? (
                        <CheckSquare
                          size={20}
                          className="text-primary"
                        />
                      ) : (
                        <Square
                          size={20}
                          className="text-gray-300"
                        />
                      )}

                      <span>
                        Water Intake (3 Liters)
                      </span>
                    </div>

                    {checklist.water && (
                      <span className="text-[10px] bg-primary text-white px-3 py-1 rounded-full font-black uppercase">
                        Done
                      </span>
                    )}
                  </motion.div>

                  {/* WALK */}

                  <motion.div
                    whileHover={{
                      scale: 1.01,
                    }}
                    onClick={() =>
                      toggleChecklist("walk")
                    }
                    className={`p-5 rounded-2xl border flex items-center justify-between text-sm cursor-pointer ${
                      checklist.walk
                        ? "bg-primary/5 border-primary/20 text-gray-900"
                        : "bg-white border-gray-100 hover:bg-soft-bg text-gray-600"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {checklist.walk ? (
                        <CheckSquare
                          size={20}
                          className="text-primary"
                        />
                      ) : (
                        <Square
                          size={20}
                          className="text-gray-300"
                        />
                      )}

                      <span>
                        Light Walk (30 Minutes)
                      </span>
                    </div>

                    {checklist.walk && (
                      <span className="text-[10px] bg-primary text-white px-3 py-1 rounded-full font-black uppercase">
                        Done
                      </span>
                    )}
                  </motion.div>

                  {/* SLEEP */}

                  <motion.div
                    whileHover={{
                      scale: 1.01,
                    }}
                    onClick={() =>
                      toggleChecklist("sleep")
                    }
                    className={`p-5 rounded-2xl border flex items-center justify-between text-sm cursor-pointer ${
                      checklist.sleep
                        ? "bg-primary/5 border-primary/20 text-gray-900"
                        : "bg-white border-gray-100 hover:bg-soft-bg text-gray-600"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {checklist.sleep ? (
                        <CheckSquare
                          size={20}
                          className="text-primary"
                        />
                      ) : (
                        <Square
                          size={20}
                          className="text-gray-300"
                        />
                      )}

                      <span>
                        Sufficient Rest (8 Hours Sleep)
                      </span>
                    </div>

                    {checklist.sleep && (
                      <span className="text-[10px] bg-primary text-white px-3 py-1 rounded-full font-black uppercase">
                        Done
                      </span>
                    )}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}

          {/* =================================================
              SYMPTOM TAB
          ================================================= */}

          {activeTab === "symptoms" && (
            <motion.div
              key="symptoms"
              initial={{
                opacity: 0,
                x: -20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: 20,
              }}
              className="col-span-12 grid grid-cols-1 md:grid-cols-12 gap-8"
            >
              {/* SYMPTOM CHECKLIST */}

              <div className="md:col-span-6 glass-panel p-8 space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <Activity
                      className="text-primary"
                      size={20}
                    />

                    Symptom Checklist
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Select current active symptoms for clinical
                    AI evaluation.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {Object.keys(symptoms).map(
                    (symptom) => (
                      <motion.div
                        whileHover={{
                          scale: 1.02,
                        }}
                        whileTap={{
                          scale: 0.98,
                        }}
                        key={symptom}
                        onClick={() =>
                          toggleSymptom(symptom)
                        }
                        className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center gap-3 text-sm font-semibold ${
                          symptoms[symptom]
                            ? "bg-primary/5 border-primary/20 text-gray-900"
                            : "bg-white border-gray-100 hover:bg-soft-bg text-gray-600"
                        }`}
                      >
                        {symptoms[symptom] ? (
                          <CheckSquare
                            className="text-primary"
                            size={18}
                          />
                        ) : (
                          <Square
                            className="text-gray-300"
                            size={18}
                          />
                        )}

                        <span>{symptom}</span>
                      </motion.div>
                    )
                  )}
                </div>

                {/* FEVER */}

                <AnimatePresence>
                  {symptoms.Fever && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        height: 0,
                      }}
                      animate={{
                        opacity: 1,
                        height: "auto",
                      }}
                      exit={{
                        opacity: 0,
                        height: 0,
                      }}
                      className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-4 overflow-hidden"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-amber-800 uppercase tracking-wide">
                          Fever Reading
                        </span>

                        <span
                          className={`text-base font-black ${
                            temperature > 102
                              ? "text-rose-600 animate-pulse"
                              : "text-amber-800"
                          }`}
                        >
                          {temperature}°F
                        </span>
                      </div>

                      <input
                        type="range"
                        min="100"
                        max="105"
                        step="0.1"
                        value={temperature}
                        onChange={(e) =>
                          setTemperature(
                            parseFloat(e.target.value)
                          )
                        }
                        className="w-full accent-amber-600 h-2 bg-amber-200 rounded-lg outline-none cursor-pointer"
                      />

                      <p className="text-xs text-amber-700 font-bold">
                        {temperature > 102
                          ? "🚨 High Fever - Emergency contact suggested"
                          : "Moderate Fever - Track closely"}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ANALYZE */}

                <button
                  onClick={handleAnalyzeSymptoms}
                  disabled={loadingSymptomAnalysis}
                  className="w-full bg-primary hover:bg-secondary disabled:opacity-50 text-white font-bold py-4 rounded-xl text-sm transition-colors shadow-lg flex justify-center items-center gap-2 cursor-pointer"
                >
                  {loadingSymptomAnalysis ? (
                    <>
                      <Loader2
                        size={18}
                        className="animate-spin"
                      />

                      Analyzing Indicators...
                    </>
                  ) : (
                    <>
                      <Sparkles size={18} />

                      Run AI Clinical Assessment
                    </>
                  )}
                </button>
              </div>

              {/* AI ASSESSMENT */}

              <div className="md:col-span-6 glass-panel p-8 space-y-6 min-h-[350px] flex flex-col">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <Sparkles
                      className="text-primary"
                      size={20}
                    />

                    AI Assessment Readout
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Review AI-generated symptom observations.
                  </p>
                </div>

                <div className="flex-grow flex flex-col justify-center">
                  {symptomAnalysis ? (
                    <motion.div
                      initial={{
                        opacity: 0,
                        scale: 0.95,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                      }}
                      className="bg-primary/5 border border-primary/20 rounded-3xl p-6 space-y-4"
                    >
                      <div className="flex items-center gap-2 text-primary">
                        <Heart size={18} />

                        <span className="text-sm font-black uppercase tracking-wider">
                          Evaluation Result
                        </span>
                      </div>

                      <p className="text-sm text-gray-700 leading-relaxed font-semibold whitespace-pre-line">
                        {symptomAnalysis}
                      </p>
                    </motion.div>
                  ) : (
                    <div className="border-2 border-dashed border-gray-200 rounded-3xl p-10 text-center bg-gray-50/50">
                      <Activity
                        size={40}
                        className="text-gray-300 mx-auto mb-4"
                      />

                      <p className="text-sm text-gray-500 font-semibold">
                        Select active symptoms and run
                        analysis to populate this readout.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* =================================================
              SCHEDULE TAB
          ================================================= */}

          {activeTab === "schedule" && (
            <motion.div
              key="schedule"
              initial={{
                opacity: 0,
                x: -20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: 20,
              }}
              transition={{
                duration: 0.3,
              }}
              className="col-span-12 grid grid-cols-1 md:grid-cols-12 gap-8"
            >

              {/* ============================================
                  LEFT SIDE
              ============================================ */}

              <div className="md:col-span-6 space-y-8">

                {/* DOCTOR VISIT */}

                <div className="glass-panel p-8 space-y-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-primary/10 text-primary px-4 py-1.5 rounded-bl-2xl font-bold text-[10px] tracking-wider uppercase">
                    Doctor Visit
                  </div>

                  <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <Calendar
                      className="text-primary"
                      size={20}
                    />

                    Physician Visit
                  </h2>

                  <AnimatePresence mode="wait">

                    {isEditingAppt ? (

                      /* EDIT FORM */

                      <motion.form
                        key="edit"
                        initial={{
                          opacity: 0,
                          y: 10,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        exit={{
                          opacity: 0,
                          y: -10,
                        }}
                        onSubmit={saveAppointment}
                        className="space-y-4 glass-card p-5"
                      >
                        <div>
                          <label className="text-[11px] font-bold text-gray-500 uppercase">
                            Consultation Date
                          </label>

                          <input
                            type="text"
                            value={apptForm.date}
                            onChange={(e) =>
                              setApptForm({
                                ...apptForm,
                                date: e.target.value,
                              })
                            }
                            className="w-full border border-gray-200 rounded-xl p-3 text-sm outline-none mt-1"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-bold text-gray-500 uppercase">
                            Time Slot
                          </label>

                          <input
                            type="text"
                            value={apptForm.time}
                            onChange={(e) =>
                              setApptForm({
                                ...apptForm,
                                time: e.target.value,
                              })
                            }
                            className="w-full border border-gray-200 rounded-xl p-3 text-sm outline-none mt-1"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-bold text-gray-500 uppercase">
                            Clinician Name
                          </label>

                          <input
                            type="text"
                            value={apptForm.doctor}
                            onChange={(e) =>
                              setApptForm({
                                ...apptForm,
                                doctor: e.target.value,
                              })
                            }
                            className="w-full border border-gray-200 rounded-xl p-3 text-sm outline-none mt-1"
                          />
                        </div>

                        <div className="flex gap-3 pt-2">
                          <button
                            type="submit"
                            className="bg-primary text-white px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
                          >
                            Save Details
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setIsEditingAppt(false)
                            }
                            className="bg-gray-100 text-gray-600 px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </motion.form>

                    ) : (

                      /* APPOINTMENT VIEW */

                      <motion.div
                        key="view"
                        initial={{
                          opacity: 0,
                          y: 10,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        className="space-y-5"
                      >
                        <div className="bg-primary/5 border border-primary/20 rounded-3xl p-6 flex justify-between items-center shadow-sm">

                          <div>
                            <p className="text-[10px] font-black text-primary uppercase tracking-widest">
                              Next Appointment
                            </p>

                            <h4 className="text-2xl font-black text-gray-900 mt-1">
                              {appointment.date}
                            </h4>

                            <p className="text-sm font-bold text-primary mt-1">
                              {appointment.time}
                            </p>
                          </div>

                          <div className="text-right">
                            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                              Physician
                            </span>

                            <p className="font-black text-gray-900 text-base mt-1">
                              {appointment.doctor}
                            </p>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            setApptForm({
                              ...appointment,
                            });

                            setIsEditingAppt(true);
                          }}
                          className="w-full glass-card hover:bg-soft-bg text-gray-700 transition-colors text-sm font-bold py-3.5 rounded-xl cursor-pointer"
                        >
                          Reschedule consultation
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* LAB TEST */}

                <div
                  className="glass-panel p-6 flex justify-between items-center group cursor-pointer hover:border-primary/30 transition-colors"
                  onClick={() => setShowTestModal(true)}
                >
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                      Due Laboratory Test
                    </span>

                    <h3 className="text-xl font-black text-gray-900">
                      CBC{" "}
                      <span className="font-bold text-gray-500 text-sm ml-1">
                        (Blood Count)
                      </span>
                    </h3>

                    <p className="text-xs font-bold text-amber-600 flex items-center gap-1.5 mt-1">
                      <AlertTriangle size={14} />

                      Due in 3 Days
                    </p>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <ChevronRight size={24} />
                  </div>
                </div>
              </div>

              {/* ============================================
                  RIGHT SIDE
              ============================================ */}

              <div className="md:col-span-6 space-y-8">

                {/* =================================================
                    AI CLINICAL RECOMMENDATIONS
                ================================================= */}

                <div className="olive-gradient rounded-[32px] p-8 shadow-[0_20px_50px_rgba(91,127,68,0.15)] relative overflow-hidden">

                  {/* DECORATIVE BACKGROUND */}

                  <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/20 rounded-full blur-2xl pointer-events-none" />

                  <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />

                  {/* HEADER */}

                  <div className="relative z-10 flex items-center gap-3 mb-6">

                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                      <Sparkles
                        size={20}
                        className="text-white"
                      />
                    </div>

                    <div>
                      <h2 className="text-xl font-bold text-white">
                        AI Clinical Recommendations
                      </h2>

                      <p className="text-xs text-white/80 mt-1">
                        Personalized insights based on your
                        latest report
                      </p>
                    </div>
                  </div>

                  {/* LOADING */}

                  {loadingSuggestions ? (

                    <div className="py-10 flex flex-col items-center justify-center relative z-10">
                      <Loader2
                        size={32}
                        className="animate-spin text-white mb-4"
                      />

                      <p className="text-sm text-white/90 font-medium">
                        Updating clinical recommendations...
                      </p>
                    </div>

                  ) : aiSuggestions &&
                    aiSuggestions.length > 0 ? (

                    /* RECOMMENDATIONS */

                    <div className="space-y-4 relative z-10">

                      {aiSuggestions.map(
                        (suggestion, index) => (

                          <motion.div
                            key={index}
                            initial={{
                              opacity: 0,
                              x: -15,
                            }}
                            animate={{
                              opacity: 1,
                              x: 0,
                            }}
                            transition={{
                              delay: index * 0.12,
                              duration: 0.3,
                            }}
                            whileHover={{
                              y: -2,
                              scale: 1.01,
                            }}
                            className="bg-white rounded-2xl border border-[#d6e6c7] p-5 shadow-sm hover:shadow-md transition-all flex items-start gap-4"
                          >

                            {/* NUMBER */}

                            <div className="shrink-0 w-8 h-8 rounded-full bg-[#eef6e8] text-[#5b7f44] flex items-center justify-center font-black text-sm">
                              {index + 1}
                            </div>

                            {/* TEXT */}

                            <div className="flex-1 min-w-0">

                              <p className="!text-gray-900 text-sm leading-7 font-semibold">
                                {suggestion}
                              </p>

                              <span className="inline-flex items-center gap-1 mt-2 !text-gray-500 text-[10px] font-bold uppercase tracking-wider">
                                <CheckCircle2 size={12} />

                                AI Recommendation
                              </span>

                            </div>

                          </motion.div>
                        )
                      )}
                    </div>

                  ) : (

                    /* EMPTY STATE */

                    <div className="relative z-10 bg-white rounded-2xl p-8 text-center">

                      <Info
                        size={30}
                        className="mx-auto mb-3 text-gray-400"
                      />

                      <p className="!text-gray-600 text-sm font-semibold">
                        No clinical recommendations
                        available yet.
                      </p>

                      <p className="!text-gray-400 text-xs mt-1">
                        Upload or analyze a report to
                        generate personalized suggestions.
                      </p>

                    </div>
                  )}
                </div>

                {/* RECOVERY TIMELINE */}

                <div className="glass-panel p-8">

                  <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-6">
                    <Activity
                      className="text-primary"
                      size={20}
                    />

                    Recovery Timeline
                  </h2>

                  <div className="space-y-6">

                    <div className="flex gap-4">
                      <div className="w-3 h-3 rounded-full bg-primary mt-1.5 shrink-0" />

                      <div>
                        <p className="text-sm font-bold text-gray-900">
                          Report analyzed
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          Latest medical report processed by
                          AI.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-3 h-3 rounded-full bg-primary mt-1.5 shrink-0" />

                      <div>
                        <p className="text-sm font-bold text-gray-900">
                          Follow-up consultation
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          Scheduled for {appointment.date}.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-3 h-3 rounded-full bg-gray-300 mt-1.5 shrink-0" />

                      <div>
                        <p className="text-sm font-bold text-gray-900">
                          CBC test
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          Recommended within the next few
                          days.
                        </p>
                      </div>
                    </div>

                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* =====================================================
          CBC TEST MODAL
      ===================================================== */}

      <AnimatePresence>
        {showTestModal && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex items-center justify-center p-5"
            onClick={() => setShowTestModal(false)}
          >
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
                y: 20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.9,
                y: 20,
              }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[28px] p-7 max-w-md w-full shadow-2xl relative"
            >

              <button
                onClick={() => setShowTestModal(false)}
                className="absolute right-5 top-5 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 cursor-pointer"
              >
                <X size={18} />
              </button>

              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                <Activity size={24} />
              </div>

              <h2 className="text-2xl font-black text-gray-900">
                CBC Blood Test
              </h2>

              <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                A Complete Blood Count helps monitor
                important blood parameters such as hemoglobin,
                white blood cells and platelets.
              </p>

              <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 mt-5">
                <p className="text-xs font-bold text-amber-700 uppercase tracking-wide">
                  Test Status
                </p>

                <p className="text-sm font-bold text-gray-800 mt-1">
                  Due in 3 Days
                </p>
              </div>

              <button
                onClick={() => setShowTestModal(false)}
                className="w-full bg-primary hover:bg-secondary text-white font-bold py-3.5 rounded-xl mt-6 cursor-pointer transition-colors"
              >
                Got it
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default FollowUp;