import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { sendOtp, verifyOtp } from "../api/auth";
import { extractErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";

type Step = "mobile" | "otp";

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [step, setStep] = useState<Step>("mobile");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSendOtp(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await sendOtp(mobile);
      setStep("otp");
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const result = await verifyOtp(mobile, otp);
      login(result.token, result.user);
      navigate("/search");
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-sm">
        <div className="flex flex-col items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy text-lg font-bold text-gold">
            K1
          </div>
          <h1 className="text-xl font-semibold text-navy">Log in to K1</h1>
        </div>

        {step === "mobile" ? (
          <form className="mt-6 flex flex-col gap-4" onSubmit={handleSendOtp}>
            <div className="flex gap-2">
              <select className="rounded-lg border border-gray-200 px-3 py-2 text-sm" disabled>
                <option>+91</option>
              </select>
              <input
                type="tel"
                required
                placeholder="Phone number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm placeholder:text-gray-400"
              />
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-navy py-2.5 text-sm font-semibold text-white disabled:opacity-60"
            >
              {loading ? "Sending…" : "Send OTP via WhatsApp"}
            </button>
            <p className="text-center text-xs text-gray-400">Access limited to L2, L3, admin.</p>
          </form>
        ) : (
          <form className="mt-6 flex flex-col gap-4" onSubmit={handleVerifyOtp}>
            <p className="text-center text-sm text-gray-500">
              Enter the OTP sent to your WhatsApp for {mobile}
            </p>
            <input
              type="text"
              inputMode="numeric"
              required
              maxLength={6}
              placeholder="6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="rounded-lg border border-gray-200 px-3 py-2 text-center text-lg tracking-widest placeholder:text-gray-400"
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-navy py-2.5 text-sm font-semibold text-white disabled:opacity-60"
            >
              {loading ? "Verifying…" : "Verify & Continue"}
            </button>
            <button
              type="button"
              onClick={() => setStep("mobile")}
              className="text-center text-xs text-gray-400 underline"
            >
              Use a different number
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
