"use client";

import { useState } from "react";
import Link from "next/link";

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
    <main className="reset-page" aria-label="Reset your password">
      <div className="reset-page-bg" aria-hidden="true">
        <img className="reset-page-wave" src="/design-references/waves-exact.png" alt="" />
      </div>

      <section className={`reset-card ${sent ? "soft-border" : ""}`} aria-label="Reset your password form">
        <div className="reset-card-brand" aria-label="HIFI Pay">
          <img
            className="reset-card-brand-icon"
            src="/design-references/logo-icon.png"
            width={41}
            height={41}
            alt=""
            aria-hidden="true"
          />
          <img
            className="reset-card-brand-wordmark"
            src="/design-references/logo-wordmark.png"
            width={162}
            height={41}
            alt="HIFI Pay"
          />
        </div>

        <div className="reset-card-copy">
          <h1 className="reset-card-title">{sent ? "Check your email" : "Reset your password"}</h1>
          <p className={`reset-card-desc ${sent ? "narrow" : ""}`}>
            {sent
              ? `Please check the email address ${email} for instructions to reset password.`
              : "Enter your email address and we will send you a link to reset your password."}
          </p>
        </div>

        {!sent ? (
          <form className="reset-form" onSubmit={handleSubmit} noValidate>
            <label className="sr-only" htmlFor="reset-email">Email address</label>
            <input
              id="reset-email"
              className="reset-input"
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
            />
            <button type="submit" className={`reset-submit ${email.trim() ? "ready" : ""}`}>
              Send Email
            </button>
          </form>
        ) : (
          <div className="reset-form">
            <button type="button" className="reset-submit ready" onClick={() => setMessage("")}>
              Resend Email
            </button>
            <Link className="reset-demo-link" href="/reset-password">Open reset page (demo)</Link>
            <span className="reset-demo-link" role="status" aria-live="polite">{message}</span>
          </div>
        )}

        {!sent ? (message ? <p className="reset-message" role="status">{message}</p> : null) : null}

        {!sent ? (
          <div className="reset-back-row">
            <Link className="reset-back-link" href="/login">
              <span className="reset-back-icon" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="16" height="16" fill="none">
                  <path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span>Return to sign in</span>
            </Link>
          </div>
        ) : null}
      </section>
    </main>
  );
}
