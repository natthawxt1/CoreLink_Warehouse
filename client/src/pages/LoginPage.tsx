/**
 * LoginPage — CoreLink Warehouse
 * Full-screen dark theme with Google and Email login options
 * Design: Dark enterprise with teal/navy accent
 */
import { useState } from "react";
import { useLocation } from "wouter";
import { Eye, EyeOff, Lock, Mail, ArrowRight, RefreshCw } from "lucide-react";
import { toast } from "sonner";

const BRAND = "oklch(0.52 0.18 185)";
const BRAND_HEX = "#1a9b8e";

type AuthStep = "login" | "otp" | "email-login";
type AuthMethod = "google" | "email";

export default function LoginPage() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<AuthStep>("login");
  const [method, setMethod] = useState<AuthMethod>("google");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [otpTimer, setOtpTimer] = useState(60);
  const [timerActive, setTimerActive] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Google login successful! Redirecting...");
      setTimeout(() => setLocation("/dashboard"), 800);
    }, 1500);
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter email address");
      return;
    }
    if (!password) {
      toast.error("Please enter password");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("otp");
      startOtpTimer();
      toast.success("Verification code sent to your email!");
    }, 1200);
  };

  const startOtpTimer = () => {
    setOtpTimer(60);
    setTimerActive(true);
    const interval = setInterval(() => {
      setOtpTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setTimerActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) {
      toast.error("Please enter 6-digit code");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Login successful! Redirecting...");
      setTimeout(() => setLocation("/dashboard"), 800);
    }, 1200);
  };

  const handleResendOtp = () => {
    if (timerActive) return;
    startOtpTimer();
    toast.success("Code resent successfully!");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0f1419 0%, #1a1f2e 50%, #1a2a3a 100%)" }}>
      
      {/* Background accent blurs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5"
        style={{ background: BRAND_HEX, filter: "blur(80px)" }} />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-5"
        style={{ background: BRAND_HEX, filter: "blur(80px)" }} />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo & Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 overflow-hidden shadow-2xl"
              style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)" }}>
              <img src="/corelink-logo.png" alt="CoreLink" className="w-full h-full object-cover" />
            </div>
          </div>

          <h1 className="text-4xl font-black text-white mb-2" style={{ fontFamily: 'Sora, sans-serif' }}>
            CoreLink
            <br />
            <span style={{ color: BRAND_HEX }}>Warehouse</span>
          </h1>

          <p className="text-gray-400 text-sm mt-4">
            Smart IT Hardware Inventory Management
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8 shadow-2xl">
          
          {step === "login" ? (
            <>
              {/* Login Method Selection */}
              <div className="space-y-4 mb-8">
                {/* Google Login */}
                <button
                  onClick={handleGoogleLogin}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-lg border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all text-white font-medium disabled:opacity-50"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Continue with Google
                </button>

                {/* Divider */}
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-white/10"></div>
                  <span className="text-xs text-gray-400">or</span>
                  <div className="flex-1 h-px bg-white/10"></div>
                </div>

                {/* Email Login */}
                <button
                  onClick={() => setMethod("email")}
                  className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-lg border transition-all text-white font-medium"
                  style={{
                    background: method === "email" ? BRAND_HEX : "transparent",
                    borderColor: method === "email" ? BRAND_HEX : "rgba(255,255,255,0.2)",
                  }}
                >
                  <Mail size={18} />
                  Continue with Email
                </button>
              </div>

              {/* 2FA Badge */}
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 mb-6">
                <Lock size={14} style={{ color: BRAND_HEX }} />
                <span className="text-xs font-medium text-gray-300">
                  Protected by 2FA and OTP verification
                </span>
              </div>

              {/* Features */}
              <div className="space-y-2 text-sm text-gray-400">
                {[
                  "📦 Real-time Inventory Tracking",
                  "🏢 Multi-Zone Warehouse Management",
                  "📊 Advanced Analytics & Reporting",
                ].map((f) => (
                  <div key={f} className="flex items-center gap-2">
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </>
          ) : step === "otp" ? (
            <>
              {/* OTP Verification */}
              <div className="mb-8">
                <h2 className="text-xl font-bold text-white mb-2">Verify Your Email</h2>
                <p className="text-sm text-gray-400">
                  We've sent a 6-digit code to<br />
                  <span className="text-white font-medium">{email}</span>
                </p>
              </div>

              <form onSubmit={handleVerifyOtp} className="space-y-4">
                {/* OTP Input */}
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-2">
                    Verification Code
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                    placeholder="000000"
                    className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white text-center text-2xl tracking-widest placeholder-gray-600 focus:outline-none focus:ring-2 transition-all font-mono"
                    style={{ "--tw-ring-color": `${BRAND_HEX}40` } as React.CSSProperties}
                  />
                </div>

                {/* Timer */}
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>
                    {timerActive ? `Resend code in ${otpTimer}s` : "Code expired?"}
                  </span>
                  {!timerActive && (
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      className="text-white hover:underline font-medium"
                    >
                      Resend
                    </button>
                  )}
                </div>

                {/* Verify Button */}
                <button
                  type="submit"
                  disabled={loading || otp.length !== 6}
                  className="w-full px-4 py-3 rounded-lg text-white font-medium transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  style={{ background: BRAND_HEX }}
                >
                  {loading ? (
                    <>
                      <RefreshCw size={16} className="animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      Verify & Login
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>

              {/* Back Button */}
              <button
                onClick={() => { setStep("login"); setOtp(""); }}
                className="w-full mt-4 px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors"
              >
                ← Back to login
              </button>
            </>
          ) : (
            <>
              {/* Email Login Form */}
              <div className="mb-8">
                <h2 className="text-xl font-bold text-white mb-2">Sign in with Email</h2>
                <p className="text-sm text-gray-400">Enter your credentials to continue</p>
              </div>

              <form onSubmit={handleEmailLogin} className="space-y-4">
                {/* Email Field */}
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@warehouse.com"
                    className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-gray-600 focus:outline-none focus:ring-2 transition-all"
                    style={{ "--tw-ring-color": `${BRAND_HEX}40` } as React.CSSProperties}
                  />
                </div>

                {/* Password Field */}
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-2">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-gray-600 focus:outline-none focus:ring-2 transition-all pr-10"
                      style={{ "--tw-ring-color": `${BRAND_HEX}40` } as React.CSSProperties}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-4 py-3 rounded-lg text-white font-medium transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  style={{ background: BRAND_HEX }}
                >
                  {loading ? (
                    <>
                      <RefreshCw size={16} className="animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      Continue to Verification
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>

              {/* Back Button */}
              <button
                onClick={() => { setStep("login"); setEmail(""); setPassword(""); }}
                className="w-full mt-4 px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors"
              >
                ← Back to login
              </button>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-xs text-gray-500">
          <p>© 2025 CoreLink Warehouse. All rights reserved.</p>
          <div className="flex items-center justify-center gap-4 mt-3">
            <a href="#" className="hover:text-gray-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </div>
  );
}
