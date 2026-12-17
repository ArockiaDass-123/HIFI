"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { startSession } from "../lib/demoAuth";
import { DEMO_USER } from "../lib/demoData";
import { HifiBrand } from "../components/AuthPieces";

/*
  Authenticator (MFA) step.
  Reference: Merchant_Sign_In 2FA-2.png shows the "Enter your code" card.
  Demo behavior: accept code 123456 and start a local session.
  Real behavior: server validates the MFA challenge.
*/
function VerifyAuthenticatorContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const provider = searchParams.get("provider");

  useEffect(() => {
    // Keep demo usable even if opened directly.
    if (!window.sessionStorage.getItem("hifi-pending-email")) {
      window.sessionStorage.setItem("hifi-pending-email", DEMO_USER.email);
    }
  }, []);

  function handleChange(value) {
    setCode(value.replace(/\D/g, "").slice(0, 6));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (code.length !== 6) {
      setMessage("Enter the 6-digit code from your authenticator.");
      return;
    }

    // Demo MFA rule.
    if (code !== DEMO_USER.mfaCode) {
      setMessage("That code is not correct. Use the demo code shown on this page.");
      return;
    }

    setBusy(true);
    setMessage("");
    startSession();
    window.sessionStorage.removeItem("hifi-pending-email");
    router.push("/dashboard");
  }

  return (
    <main className="auth-page">
      <div className="auth-wave" aria-hidden="true">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="none">
          <defs>
            <linearGradient id="aw" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ed3f91" />
              <stop offset="48%" stopColor="#a52bba" />
              <stop offset="100%" stopColor="#fa8a9e" />
            </linearGradient>
          </defs>
          {Array.from({ length: 18 }).map((_, index) => (
            <path
              key={index}
              d={`M -120 ${420 + index * 16} C 240 ${220 + index * 7}, 420 ${700 + index * 10}, 760 ${380 + index * 12} S 1180 ${220 + index * 18}, 1450 ${420 + index * 14} S 1660 ${620 + index * 8}, 1800 ${340 + index * 16}`}
              fill="none"
              stroke="url(#aw)"
              strokeWidth="1.4"
              opacity={0.18 + index * 0.015}
            />
          ))}
        </svg>
      </div>

      <section className="auth-card" aria-label="Verify authenticator code">
        <HifiBrand />

        <div className="auth-card-copy">
          <p className="auth-card-eyebrow">Two-factor authentication</p>
          <h1>Enter your code</h1>
          <p>
            {provider === "google" ? "Google sign-in (demo) verified. " : ""}
            Open your authenticator app and enter the 6-digit code for HIFI Pay.
          </p>
        </div>

        <form className="sign-in-form" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="mfa-code">6-digit code</label>
          <input
            id="mfa-code"
            className="code-input"
            inputMode="numeric"
            autoComplete="one-time-code"
            placeholder="000000"
            value={code}
            onChange={(event) => handleChange(event.target.value)}
          />

          <button type="submit" className={`primary-auth-btn ${code.length === 6 ? "ready" : ""}`} disabled={busy}>
            {busy ? "Verifying..." : "Continue"}
          </button>
        </form>

        {message ? <p className="auth-message" role="status">{message}</p> : null}

        <div className="auth-links">
          <p className="demo-note">Demo code: <b>{DEMO_USER.mfaCode}</b></p>
          <button
            type="button"
            className="secondary-auth-btn"
            onClick={() => window.alert("Demo: alternate authentication methods are not connected.")}
          >
            Try another way
          </button>
          <button
            type="button"
            className="secondary-auth-btn"
            onClick={() => window.alert("Demo: support/help is not connected.")}
          >
            Get help
          </button>
          <Link href="/login">Use a different account</Link>
        </div>
      </section>
    </main>
  );
}

export default function VerifyAuthenticatorPage() {
  return (
    <Suspense fallback={null}>
      <VerifyAuthenticatorContent />
    </Suspense>
  );
}
