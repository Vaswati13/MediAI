import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../config/supabase";

function ResetPassword() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    const setupRecovery = async () => {
      try {
        // Supabase recovery session ko listen karo
        const {
          data: { subscription },
        } = supabase.auth.onAuthStateChange((event, session) => {
          console.log("AUTH EVENT:", event);

          if (!mounted) return;

          if (event === "PASSWORD_RECOVERY" && session) {
            setCheckingSession(false);
            setError("");
          }
        });

        // Existing session check
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!mounted) return;

        if (session) {
          setCheckingSession(false);
        } else {
          // Thoda wait — recovery event aane ka chance
          setTimeout(async () => {
            const {
              data: { session: latestSession },
            } = await supabase.auth.getSession();

            if (!latestSession && mounted) {
              setError(
                "This password reset link is invalid or has expired. Please request a new link."
              );
              setCheckingSession(false);
            }
          }, 1500);
        }

        return () => {
          subscription.unsubscribe();
        };
      } catch (err) {
        console.error(err);

        if (mounted) {
          setError("Unable to verify password reset link.");
          setCheckingSession(false);
        }
      }
    };

    setupRecovery();

    return () => {
      mounted = false;
    };
  }, []);

  const handleUpdatePassword = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!password || !confirmPassword) {
      setError("Please fill in both password fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const { error } = await supabase.auth.updateUser({
        password: password,
      });

      if (error) {
        setError(error.message);
        return;
      }

      setMessage("Password updated successfully! 🎉");

      // Password reset ke baad session logout
      await supabase.auth.signOut();

      setTimeout(() => {
        navigate("/auth");
      }, 2000);
    } catch (err) {
      console.error(err);
      setError("Failed to update password.");
    } finally {
      setLoading(false);
    }
  };

  if (checkingSession) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />

          <p className="text-gray-600 font-semibold">
            Verifying reset link...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        <h1 className="text-2xl font-bold text-gray-900">
          Reset Password
        </h1>

        <p className="text-sm text-gray-500 mt-2">
          Enter your new password below.
        </p>

        {error ? (
          <div className="mt-6">
            <div className="bg-red-50 text-red-600 text-sm p-4 rounded-xl">
              {error}
            </div>

            <button
              onClick={() => navigate("/forgot-password")}
              className="w-full mt-4 bg-primary text-white font-bold py-3 rounded-xl"
            >
              Request New Reset Link
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleUpdatePassword}
            className="mt-6 space-y-4"
          >

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                New Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Confirm Password
              </label>

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 text-sm p-3 rounded-xl">
                {error}
              </div>
            )}

            {message && (
              <div className="bg-green-50 text-green-700 text-sm p-3 rounded-xl">
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white font-bold py-3 rounded-xl disabled:opacity-50"
            >
              {loading ? "Updating..." : "Update Password"}
            </button>

          </form>
        )}
      </div>
    </div>
  );
}

export default ResetPassword;