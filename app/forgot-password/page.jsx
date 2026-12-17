"use client";

import { useState } from "react";
import Link from "next/link";
import { HifiBrand } from "../components/AuthPieces";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!email.trim()) {
      setMessage("Enter the email address on your account.");
      return;
    }
    setMessage("");
    setSent(true);
  }

  return (
    <main className="auth-page">
      <div className="auth-wave" aria-hidden="true">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="none">
          <defs>
            <linearGradient id="fw" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ed3f91" />
              <stop offset=".48" stopColor="#a52bba" />
              <stop offset="1" stopColor="#fa8a9e" />
            </linearGradient>
          </defs>
          {Array.from({ length: 18 }).map((_, index) => (
            <path key={index} d={`M -120 ${420 + index * 16} C 240 ${220 + index * 7}, 420 ${700 + index * 10}, 760 ${380 + index * 12} S 1180 ${220 + index * 18}, 1450 ${420 + index * 14} S 1660 ${620 + index * 8}, 1800 ${340 + index * 16}`} fill="none" stroke="url(#fw)" strokeWidth="1.4" opacity={0.18 + index * 0.015} />
          ))}
        </svg>
      </div>

      <section className="auth-card" aria-label="Forgot password">
        <HifiBrand />
        <div className="auth-card-copy">
          <p className="auth-card-eyebrow">Password reset</p>
          <h1>{sent ? "Check your email" : "Forgot your password?"}</h1>
          <p>
            {sent
              ? `If an account exists for ${email}, we sent a reset link. In this demo, open the reset page directly.`
              : "Enter your email address and we’ll send you a link to reset your password."}
          </p>
        </div>

        {!sent ? (
          <form className="sign-in-form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="reset-email">Email address</label>
            <input id="reset-email" type="email" placeholder="Email address" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" />
            <button type="submit" className={`primary-auth-btn ${email.trim() ? "ready" : ""}`}>Send reset link</button>
          </form>
        ) : (
          <div className="sign-in-form">
            <Link className="primary-auth-btn ready link-btn" href="/reset-password">Open reset page (demo)</Link>
            <button type="button" className="secondary-auth-btn" onClick={() => setSent(false)}>Resend email</button>
          </div>
        )}

        {message ? <p className="auth-message" role="status">{message}</p> : null}
        <div className="auth-links">
          <Link href="/login">Back to sign in</Link>
        </div>
      </section>
    </main>
  );
}
