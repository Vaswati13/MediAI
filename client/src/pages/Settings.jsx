import { useState, useEffect } from "react";
import {
  Moon,
  Sun,
  Bell,
  Shield,
  LogOut,
  Globe,
  Lock,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../config/supabase";

function Settings() {
  const navigate = useNavigate();

  // =========================================================
  // DARK / LIGHT MODE
  // =========================================================

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  // =========================================================
  // LANGUAGE
  // =========================================================

  const [language, setLanguage] = useState(
    localStorage.getItem("language") || "English"
  );

  const handleLanguage = (e) => {
    const value = e.target.value;

    setLanguage(value);
    localStorage.setItem("language", value);
  };

  // =========================================================
  // NOTIFICATIONS
  // =========================================================

  const [notifications, setNotifications] = useState({
    report: localStorage.getItem("notification_report") !== "false",

    reminder:
      localStorage.getItem("notification_reminder") !== "false",

    tips: localStorage.getItem("notification_tips") === "true",
  });

  const toggleNotification = (type) => {
    const newValue = !notifications[type];

    setNotifications((prev) => ({
      ...prev,
      [type]: newValue,
    }));

    localStorage.setItem(
      `notification_${type}`,
      String(newValue)
    );
  };

  // =========================================================
  // CHANGE PASSWORD
  // =========================================================

  const [showPassword, setShowPassword] = useState(false);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Website-style message
  const [toast, setToast] = useState({
    show: false,
    type: "",
    message: "",
  });

  const showToast = (type, message) => {
    setToast({
      show: true,
      type,
      message,
    });

    setTimeout(() => {
      setToast({
        show: false,
        type: "",
        message: "",
      });
    }, 3000);
  };

  const handlePasswordChange = async () => {
    if (!newPassword || !confirmPassword) {
      showToast(
        "error",
        "Please enter both password fields."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      showToast(
        "error",
        "Passwords do not match."
      );
      return;
    }

    if (newPassword.length < 6) {
      showToast(
        "error",
        "Password must contain at least 6 characters."
      );
      return;
    }

    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        throw error;
      }

      setNewPassword("");
      setConfirmPassword("");
      setShowPassword(false);

      showToast(
        "success",
        "Password changed successfully!"
      );
    } catch (error) {
      console.error("Password update error:", error);

      showToast(
        "error",
        error.message || "Could not change password."
      );
    }
  };

  // =========================================================
  // LOGOUT
  // =========================================================

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("patientId");

      navigate("/auth", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);

      showToast(
        "error",
        "Logout failed. Please try again."
      );
    }
  };

  // =========================================================
  // INPUT CLASS
  // =========================================================

  const inputClass = `
    w-full
    mt-2
    p-3
    rounded-xl
    border
    border-gray-200
    dark:border-gray-700
    bg-white
    dark:bg-gray-800
    text-gray-900
    dark:text-white
    outline-none
    transition
    focus:ring-2
    focus:ring-green-500
  `;

  return (
    <div
      className="
        relative
        min-h-screen
        space-y-6
        bg-gradient-to-br
        from-[#f8fbf5]
        via-[#e7f0df]
        to-[#bfd8a8]
        dark:from-gray-950
        dark:via-gray-900
        dark:to-gray-800
        p-8
        transition-colors
        duration-300
      "
    >

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div>
        <h1 className="text-3xl font-black text-gray-900 dark:text-white">
          Settings
        </h1>

        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Manage your MediAI preferences
        </p>
      </div>


      {/* =====================================================
          APPEARANCE
      ===================================================== */}

      <div className="glass-card p-6 rounded-3xl">

        <div className="flex justify-between items-center">

          <div className="flex items-center gap-4">

            <div
              className="
                w-11
                h-11
                rounded-xl
                bg-green-100
                dark:bg-green-900/30
                flex
                items-center
                justify-center
              "
            >
              {darkMode ? (
                <Moon
                  size={21}
                  className="text-green-700 dark:text-green-400"
                />
              ) : (
                <Sun
                  size={21}
                  className="text-green-700 dark:text-green-400"
                />
              )}
            </div>

            <div>

              <h2 className="font-bold text-lg text-gray-900 dark:text-white">
                Appearance
              </h2>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {darkMode
                  ? "Dark mode is currently enabled"
                  : "Light mode is currently enabled"}
              </p>

            </div>

          </div>


          {/* THEME TOGGLE */}

          <button
            onClick={toggleTheme}
            type="button"
            aria-label="Toggle dark mode"
            className={`
              relative
              w-14
              h-7
              rounded-full
              p-1
              transition-all
              duration-300
              ${
                darkMode
                  ? "bg-primary"
                  : "bg-gray-300"
              }
            `}
          >

            <div
              className={`
                bg-white
                w-5
                h-5
                rounded-full
                shadow
                transition-transform
                duration-300
                ${
                  darkMode
                    ? "translate-x-7"
                    : "translate-x-0"
                }
              `}
            />

          </button>

        </div>

      </div>


      {/* =====================================================
          LANGUAGE
      ===================================================== */}

      <div className="glass-card p-6 rounded-3xl">

        <div className="flex gap-4 items-center mb-5">

          <div
            className="
              w-11
              h-11
              rounded-xl
              bg-blue-100
              dark:bg-blue-900/30
              flex
              items-center
              justify-center
            "
          >
            <Globe
              size={21}
              className="text-blue-600 dark:text-blue-400"
            />
          </div>

          <div>

            <h2 className="font-bold text-lg text-gray-900 dark:text-white">
              Language
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Choose your preferred language
            </p>

          </div>

        </div>


        <select
          value={language}
          onChange={handleLanguage}
          className="
            border
            border-gray-200
            dark:border-gray-700
            rounded-xl
            p-3
            w-full
            bg-white
            dark:bg-gray-800
            text-gray-800
            dark:text-white
            outline-none
            focus:ring-2
            focus:ring-green-500
          "
        >

          <option value="English">
            English
          </option>

          <option value="Hindi">
            Hindi
          </option>

          <option value="Odia">
            Odia
          </option>

        </select>

      </div>


      {/* =====================================================
          NOTIFICATIONS
      ===================================================== */}

      <div className="glass-card p-6 rounded-3xl">

        <div className="flex gap-4 items-center mb-4">

          <div
            className="
              w-11
              h-11
              rounded-xl
              bg-yellow-100
              dark:bg-yellow-900/30
              flex
              items-center
              justify-center
            "
          >
            <Bell
              size={21}
              className="text-yellow-600 dark:text-yellow-400"
            />
          </div>

          <div>

            <h2 className="font-bold text-lg text-gray-900 dark:text-white">
              Notifications
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Choose which notifications you receive
            </p>

          </div>

        </div>


        {/* REPORT ANALYSIS */}

        <div
          className="
            flex
            justify-between
            items-center
            py-4
            border-b
            border-gray-100
            dark:border-gray-700
          "
        >

          <div>

            <p className="font-medium text-gray-800 dark:text-white">
              Report Analysis
            </p>

            <p className="text-xs text-gray-400 mt-1">
              Notify when AI analysis is complete
            </p>

          </div>

          <input
            type="checkbox"
            checked={notifications.report}
            onChange={() =>
              toggleNotification("report")
            }
            className="
              w-5
              h-5
              accent-green-700
              cursor-pointer
            "
          />

        </div>


        {/* APPOINTMENT REMINDER */}

        <div
          className="
            flex
            justify-between
            items-center
            py-4
            border-b
            border-gray-100
            dark:border-gray-700
          "
        >

          <div>

            <p className="font-medium text-gray-800 dark:text-white">
              Appointment Reminder
            </p>

            <p className="text-xs text-gray-400 mt-1">
              Receive reminder notifications
            </p>

          </div>

          <input
            type="checkbox"
            checked={notifications.reminder}
            onChange={() =>
              toggleNotification("reminder")
            }
            className="
              w-5
              h-5
              accent-green-700
              cursor-pointer
            "
          />

        </div>


        {/* HEALTH TIPS */}

        <div
          className="
            flex
            justify-between
            items-center
            py-4
          "
        >

          <div>

            <p className="font-medium text-gray-800 dark:text-white">
              Health Tips
            </p>

            <p className="text-xs text-gray-400 mt-1">
              Receive useful health tips
            </p>

          </div>

          <input
            type="checkbox"
            checked={notifications.tips}
            onChange={() =>
              toggleNotification("tips")
            }
            className="
              w-5
              h-5
              accent-green-700
              cursor-pointer
            "
          />

        </div>

      </div>


      {/* =====================================================
          PRIVACY & SECURITY
      ===================================================== */}

      <div className="glass-card p-6 rounded-3xl">

        <div className="flex gap-4 items-center mb-5">

          <div
            className="
              w-11
              h-11
              rounded-xl
              bg-purple-100
              dark:bg-purple-900/30
              flex
              items-center
              justify-center
            "
          >
            <Shield
              size={21}
              className="text-purple-600 dark:text-purple-400"
            />
          </div>

          <div>

            <h2 className="font-bold text-lg text-gray-900 dark:text-white">
              Privacy & Security
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Keep your account secure
            </p>

          </div>

        </div>


        {/* CHANGE PASSWORD */}

        <button
          onClick={() => setShowPassword(true)}
          type="button"
          className="
            flex
            items-center
            gap-3
            text-primary
            font-semibold
            hover:text-secondary
            transition
          "
        >

          <Lock size={18} />

          Change Password

        </button>


        {/* LOGOUT */}

        <button
          onClick={handleLogout}
          type="button"
          className="
            flex
            items-center
            gap-3
            text-red-600
            mt-5
            hover:text-red-700
            transition
            font-semibold
          "
        >

          <LogOut size={18} />

          Logout

        </button>

      </div>


      {/* =====================================================
          CHANGE PASSWORD MODAL
      ===================================================== */}

      {showPassword && (

        <div
          className="
            fixed
            inset-0
            bg-black/50
            backdrop-blur-sm
            flex
            items-center
            justify-center
            z-50
            p-4
          "
        >

          <div
            className="
              bg-white
              dark:bg-gray-900
              rounded-3xl
              p-6
              w-full
              max-w-md
              shadow-2xl
              border
              border-gray-100
              dark:border-gray-800
            "
          >

            {/* MODAL HEADER */}

            <div className="flex justify-between items-center mb-6">

              <div>

                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Change Password
                </h2>

                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Create a new secure password
                </p>

              </div>

              <button
                type="button"
                onClick={() => {
                  setShowPassword(false);
                  setNewPassword("");
                  setConfirmPassword("");
                }}
                className="
                  w-9
                  h-9
                  rounded-xl
                  bg-gray-100
                  dark:bg-gray-800
                  flex
                  items-center
                  justify-center
                  text-gray-500
                  dark:text-gray-400
                  hover:text-gray-900
                  dark:hover:text-white
                  transition
                "
              >
                ✕
              </button>

            </div>


            {/* FORM */}

            <div className="space-y-4">

              {/* NEW PASSWORD */}

              <div>

                <label className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                  New Password
                </label>

                <input
                  type="password"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) =>
                    setNewPassword(e.target.value)
                  }
                  className={inputClass}
                />

              </div>


              {/* CONFIRM PASSWORD */}

              <div>

                <label className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                  Confirm Password
                </label>

                <input
                  type="password"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  className={inputClass}
                />

              </div>


              {/* UPDATE PASSWORD */}

              <button
                onClick={handlePasswordChange}
                type="button"
                className="
                  w-full
                  bg-gradient-to-r
                  from-[#355126]
                  to-[#6f934d]
                  hover:opacity-90
                  text-white
                  py-3
                  rounded-xl
                  font-bold
                  transition
                  shadow-md
                "
              >
                Update Password
              </button>

            </div>

          </div>

        </div>

      )}


      {/* =====================================================
          WEBSITE STYLE TOAST
      ===================================================== */}

      {toast.show && (

        <div
          className="
            fixed
            top-6
            right-6
            z-[100]
            animate-slide-up
          "
        >

          <div
            className={`
              min-w-[320px]
              max-w-[420px]
              rounded-2xl
              px-5
              py-4
              shadow-2xl
              border
              backdrop-blur-xl
              flex
              items-center
              gap-3
              ${
                toast.type === "success"
                  ? `
                    bg-white/95
                    dark:bg-gray-800/95
                    border-green-200
                    dark:border-green-800
                  `
                  : `
                    bg-white/95
                    dark:bg-gray-800/95
                    border-red-200
                    dark:border-red-800
                  `
              }
            `}
          >

            {/* ICON */}

            <div
              className={`
                w-10
                h-10
                rounded-full
                flex
                items-center
                justify-center
                flex-shrink-0
                ${
                  toast.type === "success"
                    ? "bg-green-100 dark:bg-green-900/30"
                    : "bg-red-100 dark:bg-red-900/30"
                }
              `}
            >

              {toast.type === "success" ? (
                <span className="text-green-600 dark:text-green-400 text-xl">
                  ✓
                </span>
              ) : (
                <span className="text-red-600 dark:text-red-400 text-xl">
                  !
                </span>
              )}

            </div>


            {/* MESSAGE */}

            <div className="flex-1">

              <p className="font-bold text-gray-900 dark:text-white text-sm">

                {toast.type === "success"
                  ? "Success"
                  : "Something went wrong"}

              </p>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                {toast.message}
              </p>

            </div>


            {/* CLOSE */}

            <button
              onClick={() =>
                setToast({
                  show: false,
                  type: "",
                  message: "",
                })
              }
              className="
                text-gray-400
                hover:text-gray-700
                dark:hover:text-white
                text-lg
              "
            >
              ×
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default Settings;