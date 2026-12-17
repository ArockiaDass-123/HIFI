"use client";

import { useState } from "react";
import Link from "next/link";
import { HifiBrand } from "../components/AuthPieces";
import { DEMO_USER } from "../lib/demoData";

export default function RegisterPage() {
  const [step, setStep] = useState("form"); // form | verify | done
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");

  function submitForm(event) {
    event.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Enter a valid work email address.");
      return;
    }
    setMessage("");
    setStep("verify");
  }

  function submitCode(event) {
    event.preventDefault();
    if (code.replace(/\D/g, "") !== DEMO_USER.mfaCode) {
      setMessage(`Enter the demo 6-digit code: ${DEMO_USER.mfaCode}.`);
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
            <linearGradient id="rgw" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ed3f91" />
              <stop offset=".48" stopColor="#a52bba" />
              <stop offset="1" stopColor="#fa8a9e" />
            </linearGradient>
          </defs>
          {Array.from({ length: 18 }).map((_, index) => (
            <path key={index} d={`M -120 ${420 + index * 16} C 240 ${220 + index * 7}, 420 ${700 + index * 10}, 760 ${380 + index * 12} S 1180 ${220 + index * 18}, 1450 ${420 + index * 14} S 1660 ${620 + index * 8}, 1800 ${340 + index * 16}`} fill="none" stroke="url(#rgw)" strokeWidth="1.4" opacity={0.18 + index * 0.015} />
          ))}
        </svg>
      </div>

      <section className="auth-card wide" aria-label="Merchant registration">
        <HifiBrand />

        {step === "form" && (
          <>
            <div className="auth-card-copy">
              <p className="auth-card-eyebrow">Merchant onboarding</p>
              <h1>Request access to HIFI Pay</h1>
              <p>We’re onboarding select merchants. Share your work email and we’ll send a verification code.</p>
            </div>
            <form className="sign-in-form" onSubmit={submitForm}>
              <label className="sr-only" htmlFor="reg-email">Work email</label>
              <input id="reg-email" type="email" placeholder="Work email address" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
              <button type="submit" className={`primary-auth-btn ${email.trim() ? "ready" : ""}`}>Send verification code</button>
            </form>
          </>
        )}

        {step === "verify" && (
          <>
            <div className="auth-card-copy">
              <p className="auth-card-eyebrow">Verify your email</p>
              <h1>Enter the 6-digit code</h1>
              <p>We sent a code to <b>{email}</b>. This confirms your registration email (separate from authenticator MFA).</p>
            </div>
            <form className="sign-in-form" onSubmit={submitCode}>
              <label className="sr-only" htmlFor="reg-code">Registration code</label>
              <input id="reg-code" className="code-input" inputMode="numeric" autoComplete="one-time-code" placeholder="000000" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} />
              <button type="submit" className={`primary-auth-btn ${code.length === 6 ? "ready" : ""}`}>Verify email</button>
              <button type="button" className="secondary-auth-btn" onClick={() => setMessage("A new code was sent (demo).")}>Resend code</button>
            </form>
            <p className="demo-note">Demo code: <b>{DEMO_USER.mfaCode}</b></p>
          </>
        )}

        {step === "done" && (
          <>
            <div className="auth-card-copy">
              <p className="auth-card-eyebrow">Application received</p>
              <h1>You’re on the list</h1>
              <p>Thanks — your registration email is verified. In this demo, you can continue to the dashboard. In production, access would be enabled after approval.</p>
            </div>
            <div className="sign-in-form">
              <Link className="primary-auth-btn ready link-btn" href="/login">Continue to sign in</Link>
            </div>
          </>
        )}

        {message ? <p className="auth-message" role="status">{message}</p> : null}
        <div className="auth-links">
          <Link href="/login">Already have an account? Sign in</Link>
        </div>
      </section>
    </main>
  );
}
