import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";
import Upload from "./pages/Upload";
import AIAnalysis from "./pages/AIAnalysis";
import CompareReports from "./pages/CompareReports";
import FollowUp from "./pages/FollowUp";
import HealthInsights from "./pages/HealthInsights";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Prescription from "./pages/Prescription";

import Auth from "./pages/Auth";
import Landing from "./pages/Landing";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import ProtectedRoute from "./components/ProtectedRoute";

import { useState, useEffect } from "react";
import SplashScreen from "./components/SplashScreen";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const alreadyVisited = sessionStorage.getItem("visited");

    if (alreadyVisited) {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <SplashScreen
        onFinish={() => {
          sessionStorage.setItem("visited", "true");
          setLoading(false);
        }}
      />
    );
  }

  return (
    <BrowserRouter>
      <Routes>

        {/* ================= PUBLIC ROUTES ================= */}

        <Route path="/" element={<Landing />} />

        {/* Login / Signup */}
        <Route path="/auth" element={<Auth />} />

        {/* Forgot Password */}
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Reset Password */}
        <Route path="/reset-password" element={<ResetPassword />} />


        {/* ================= PROTECTED ROUTES ================= */}

        <Route element={<ProtectedRoute />}>

          <Route element={<DashboardLayout />}>

            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/reports" element={<Reports />} />

            <Route path="/upload" element={<Upload />} />

            <Route path="/analysis" element={<AIAnalysis />} />

            <Route
              path="/analysis/:reportId"
              element={<AIAnalysis />}
            />

            <Route
              path="/compare"
              element={<CompareReports />}
            />

            <Route
              path="/followup"
              element={<FollowUp />}
            />

            <Route
              path="/insights"
              element={<HealthInsights />}
            />

            <Route
              path="/profile"
              element={<Profile />}
            />

            <Route
              path="/settings"
              element={<Settings />}
            />

            <Route
              path="/prescription"
              element={<Prescription />}
            />

          </Route>

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;