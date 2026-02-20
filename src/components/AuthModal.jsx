import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AuthModal({ isOpen, mode, onClose }) {
  const { login, register } = useAuth();
  const [currentMode, setCurrentMode] = useState(mode);
  const [role, setRole] = useState("loser");
  const [resetMethod, setResetMethod] = useState("email");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({
    full_name: "",
    email: "",
    phone_number: "",
    password: "",
    confirmPassword: ""
  });
  const [forgotData, setForgotData] = useState({ email: "", phone: "" });

  // Reset form when mode changes
  useEffect(() => {
    setCurrentMode(mode);
    setError("");
    setLoginData({ email: "", password: "" });
    setRegisterData({
      full_name: "",
      email: "",
      phone_number: "",
      password: "",
      confirmPassword: ""
    });
    setForgotData({ email: "", phone: "" });
    setRole("loser");
    setResetMethod("email");
  }, [mode, isOpen]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    if (!loginData.email || !loginData.password) {
      setError("Please enter both email and password.");
      return;
    }
    
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(loginData.email)) {
      setError("Please provide a valid email address.");
      return;
    }
    
    setLoading(true);
    
    try {
      await login(loginData);
      onClose();
        navigate('/dashboard');
    } catch (err) {
      console.log(err)
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    if (!registerData.full_name || !registerData.email || !registerData.password || !registerData.confirmPassword) {
      setError("Please fill in all required fields.");
      return;
    }
    
    if (registerData.full_name.trim().length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }
    
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(registerData.email)) {
      setError("Please provide a valid email address.");
      return;
    }
    
    const validDomains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'icloud.com', 'protonmail.com', 'lostandfound.rw'];
    const emailDomain = registerData.email.split('@')[1]?.toLowerCase();
    if (!validDomains.includes(emailDomain)) {
      setError("Please use a valid email provider (Gmail, Yahoo, Outlook, etc.).");
      return;
    }
    
    if (registerData.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    
    if (registerData.password !== registerData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    
    try {
      const userData = {
        email: registerData.email,
        password: registerData.password,
        full_name: registerData.full_name,
        phone_number: registerData.phone_number,
        role: role,
        language_preference: 'en'
      };

      await register(userData);
      setError("");
      setCurrentMode("login");
      setRegisterData({
        full_name: "",
        email: "",
        phone_number: "",
        password: "",
        confirmPassword: ""
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    const value = resetMethod === "email" ? forgotData.email : forgotData.phone;
    if (!value) {
      setError(`Please enter your ${resetMethod === "email" ? "email" : "phone number"}.`);
      return;
    }
    
    setLoading(true);
    
    try {
      // Add your forgot password API call here
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      setError("");
      setCurrentMode("login");
      alert(`Reset code sent to your ${resetMethod === "email" ? "email" : "phone"}`);
    } catch (err) {
      setError("Failed to send reset code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-8 relative max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>

        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-500 text-xl hover:text-gray-700"
          disabled={loading}
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-center text-green-700 mb-2">
          {currentMode === "login" && "Welcome Back"}
          {currentMode === "register" && "Create Account"}
          {currentMode === "forgot" && "Reset Password"}
        </h2>

        <p className="text-center text-gray-500 mb-6">
          {currentMode === "login" && "Login to continue"}
          {currentMode === "register" && "Register to report or find items"}
          {currentMode === "forgot" && "We'll send you a reset code"}
        </p>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {currentMode === "login" && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={loginData.email}
              onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
              className="w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
              disabled={loading}
            />

            <input
              type="password"
              placeholder="Password"
              value={loginData.password}
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
              className="w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
              disabled={loading}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Loading..." : "Login"}
            </button>

            <div className="flex justify-between text-sm mt-2">
              <button
                type="button"
                onClick={() => setCurrentMode("forgot")}
                className="text-green-700 font-semibold hover:underline"
                disabled={loading}
              >
                Forgot password?
              </button>

              <button
                type="button"
                onClick={() => setCurrentMode("register")}
                className="text-green-700 font-semibold hover:underline"
                disabled={loading}
              >
                Register
              </button>
            </div>
          </form>
        )}

        {currentMode === "register" && (
          <form onSubmit={handleRegisterSubmit} className="space-y-4">

            <div className="space-y-2">
              <p className="text-sm font-semibold text-gray-600">
                Register as:
              </p>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole("loser")}
                  disabled={loading}
                  className={`px-4 py-2 rounded-lg border transition ${
                    role === "loser"
                      ? "bg-green-600 text-white border-green-600"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  I Lost an Item
                </button>

                <button
                  type="button"
                  onClick={() => setRole("finder")}
                  disabled={loading}
                  className={`px-4 py-2 rounded-lg border transition ${
                    role === "finder"
                      ? "bg-green-600 text-white border-green-600"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  I Found an Item
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate('/register-police');
                  }}
                  className="col-span-2 px-4 py-2 rounded-lg border bg-blue-600 text-white hover:bg-blue-700 transition"
                >
                  👮 I'm a Police Officer
                </button>
              </div>
            </div>

            <input
              type="text"
              placeholder="Full Name"
              value={registerData.full_name}
              onChange={(e) => setRegisterData({ ...registerData, full_name: e.target.value })}
              className="w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
              disabled={loading}
            />

            <input
              type="email"
              placeholder="Email"
              value={registerData.email}
              onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
              className="w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
              disabled={loading}
            />

            <input
              type="tel"
              placeholder="Phone Number (e.g., +250788123456)"
              value={registerData.phone_number}
              onChange={(e) => setRegisterData({ ...registerData, phone_number: e.target.value })}
              className="w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
              disabled={loading}
            />

            <input
              type="password"
              placeholder="Password (min 6 characters)"
              value={registerData.password}
              onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
              className="w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
              disabled={loading}
            />

            <input
              type="password"
              placeholder="Confirm Password"
              value={registerData.confirmPassword}
              onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
              className="w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
              disabled={loading}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Registering..." : "Register"}
            </button>

            <div className="text-center text-sm">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setCurrentMode("login")}
                className="text-green-700 font-semibold hover:underline"
                disabled={loading}
              >
                Login
              </button>
            </div>
          </form>
        )}

        {currentMode === "forgot" && (
          <form onSubmit={handleForgotSubmit} className="space-y-4">

            <div className="flex gap-4 justify-center mb-2">
              <button
                type="button"
                onClick={() => setResetMethod("email")}
                disabled={loading}
                className={`px-4 py-2 rounded-lg border transition ${
                  resetMethod === "email"
                    ? "bg-green-600 text-white border-green-600"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                Email
              </button>

              <button
                type="button"
                onClick={() => setResetMethod("phone")}
                disabled={loading}
                className={`px-4 py-2 rounded-lg border transition ${
                  resetMethod === "phone"
                    ? "bg-green-600 text-white border-green-600"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                Phone
              </button>
            </div>

            {resetMethod === "email" ? (
              <input
                type="email"
                placeholder="Enter your email"
                value={forgotData.email}
                onChange={(e) => setForgotData({ ...forgotData, email: e.target.value })}
                className="w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
                disabled={loading}
              />
            ) : (
              <input
                type="tel"
                placeholder="Enter your phone number"
                value={forgotData.phone}
                onChange={(e) => setForgotData({ ...forgotData, phone: e.target.value })}
                className="w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
                disabled={loading}
              />
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Sending..." : "Send Reset Code"}
            </button>

            <div className="text-center text-sm">
              Remembered your password?{" "}
              <button
                type="button"
                onClick={() => setCurrentMode("login")}
                className="text-green-700 font-semibold hover:underline"
                disabled={loading}
              >
                Back to Login
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}