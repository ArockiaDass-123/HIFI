"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HifiBrand } from "../components/AuthPieces";
import { DEMO_USER } from "../lib/demoData";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState("password"); // password | verify | done
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");

  function handlePasswordSubmit(event) {
    event.preventDefault();
    if (password.length < 8) {
      setMessage("Use at least 8 characters.");
      return;
    }
    if (password !== confirm) {
      setMessage("Passwords do not match.");
      return;
    }
    setMessage("");
    setStep("verify");
  }

  function handleVerifySubmit(event) {
    event.preventDefault();
    if (code.replace(/\D/g, "") !== DEMO_USER.mfaCode) {
      setMessage(`Enter the demo authenticator code: ${DEMO_USER.mfaCode}.`);
      return;
    }
    setMessage("");
    setStep("done");
  }

  return (
    <main className="auth-page">
      <div className="auth-wave" aria-hidden="true">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="none">
          <defs>
            <linearGradient id="rw" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ed3f91" />
              <stop offset=".48" stopColor="#a52bba" />
              <stop offset="1" stopColor="#fa8a9e" />
            </linearGradient>
          </defs>
          {Array.from({ length: 18 }).map((_, index) => (
            <path key={index} d={`M -120 ${420 + index * 16} C 240 ${220 + index * 7}, 420 ${700 + index * 10}, 760 ${380 + index * 12} S 1180 ${220 + index * 18}, 1450 ${420 + index * 14} S 1660 ${620 + index * 8}, 1800 ${340 + index * 16}`} fill="none" stroke="url(#rw)" strokeWidth="1.4" opacity={0.18 + index * 0.015} />
          ))}
        </svg>
      </div>

      <section className="auth-card" aria-label="Reset password">
        <HifiBrand />

        {step === "password" && (
          <>
            <div className="auth-card-copy">
              <p className="auth-card-eyebrow">Password reset</p>
              <h1>Set a new password</h1>
              <p>Your new password must be at least 8 characters.</p>
            </div>
            <form className="sign-in-form" onSubmit={handlePasswordSubmit}>
              <label className="sr-only" htmlFor="new-password">New password</label>
              <input id="new-password" type="password" placeholder="New password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
              <label className="sr-only" htmlFor="confirm-password">Re-enter password</label>
              <input id="confirm-password" type="password" placeholder="Re-enter password" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" />
              <button type="submit" className={`primary-auth-btn ${password && confirm ? "ready" : ""}`}>Reset password</button>
            </form>
          </>
        )}

        {step === "verify" && (
          <>
            <div className="auth-card-copy">
              <p className="auth-card-eyebrow">Verify it’s you</p>
              <h1>Enter authenticator code</h1>
              <p>Confirm the change with the 6-digit code from your authenticator app.</p>
            </div>
            <form className="sign-in-form" onSubmit={handleVerifySubmit}>
              <label className="sr-only" htmlFor="reset-code">6-digit code</label>
              <input id="reset-code" className="code-input" inputMode="numeric" autoComplete="one-time-code" placeholder="000000" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} />
              <button type="submit" className={`primary-auth-btn ${code.length === 6 ? "ready" : ""}`}>Confirm change</button>
            </form>
            <p className="demo-note">Demo code: <b>{DEMO_USER.mfaCode}</b></p>
          </>
        )}

        {step === "done" && (
          <>
            <div className="auth-card-copy">
              <p className="auth-card-eyebrow">Success</p>
              <h1>Password changed!</h1>
              <p>Your password has been updated. You can continue to your dashboard.</p>
            </div>
            <div className="sign-in-form">
              <button type="button" className="primary-auth-btn ready" onClick={() => router.push("/dashboard")}>Continue to Dashboard</button>
            </div>
          </>
        )}

        {message ? <p className="auth-message" role="status">{message}</p> : null}
        <div className="auth-links">
          <Link href="/login">Back to sign in</Link>
        </div>
      </section>
    </main>
  );
}
