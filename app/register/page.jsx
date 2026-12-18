"use client";

import { useState } from "react";
import Link from "next/link";
import { DEMO_USER } from "../lib/demoData";

/*
  Register/request-access page. Uses same visual design as sign-in page.
  Demo registration flow preserved.
*/
const BENEFITS = [
  { title: "Get Started Quickly", text: "Integrate with developer friendly API\u2019s or pre-built solutions" },
  { title: "Support Any Business Model", text: "From SAAS, marketplaces, e-commerce, to platforms - use HIFI to accelerate payments" },
  { title: "Join The Forefront Of Payments", text: "Connect into over 300+ wallets and modernize your tech stack in under 5 minutes." },
];

function CheckIcon() {
  return (
    <svg className="login-benefit-icon" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <circle cx="10" cy="10" r="8.5" fill="none" stroke="#F7F5FF" strokeWidth="1.2" />
      <path d="M6 10.2 8.7 13 14.2 7.4" fill="none" stroke="#F7F5FF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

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
    <main className="login-page">
      <div className="login-wave" aria-hidden="true">
        <svg viewBox="0 0 1689.21 982" preserveAspectRatio="none">
          <defs>
            <linearGradient id="loginLine" x1="0" y1="0" x2="1" y2="0.8">
              <stop offset="0%" stopColor="#7a1a6a" />
              <stop offset="35%" stopColor="#d84a8a" />
              <stop offset="60%" stopColor="#f08ab0" />
              <stop offset="100%" stopColor="#f2a6b8" />
            </linearGradient>
          </defs>
          {Array.from({ length: 22 }).map((_, i) => (
            <path key={i} d={`M -80 ${430 + i * 18} C 260 ${180 + i * 10}, 520 ${700 + i * 12}, 860 ${360 + i * 14} S 1260 ${180 + i * 16}, 1500 ${430 + i * 14} S 1720 ${640 + i * 8}, 1800 ${320 + i * 16}`} fill="none" stroke="url(#loginLine)" strokeWidth="1.2" opacity={0.12 + i * 0.018} />
          ))}
        </svg>
      </div>

      <section className="login-marketing" aria-label="HIFI Pay onboarding">
        <p className="login-eyebrow">Get started with</p>
        <h1 className="login-hero" aria-label="HIFI Pay">
          <span className="login-hero-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="img" focusable="false">
              <circle cx="9" cy="12" r="7" /><circle cx="15" cy="12" r="7" />
            </svg>
          </span>
          <span className="login-hero-wordmark"><span className="login-hero-hifi">HIFI</span><span className="login-hero-pay"> Pay</span></span>
        </h1>
        <p className="login-lead">We are onboarding select merchants for H2 2023. Please fill out our onboarding form to request access and we will be in touch within 24 hours.</p>
        <div className="login-benefits" aria-label="Benefits">
          {BENEFITS.map((item) => (
            <div className="login-benefit" key={item.title}>
              <h2 className="login-benefit-title">{item.title}</h2>
              <div className="login-benefit-row"><CheckIcon /><p className="login-benefit-text">{item.text}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="login-card" aria-label="Merchant registration">
        <div className="login-brand" aria-label="HIFI Pay">
          <span className="login-brand-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="img" focusable="false">
              <circle cx="9" cy="12" r="7" /><circle cx="15" cy="12" r="7" />
            </svg>
          </span>
          <span className="login-brand-name"><b>HIFI</b> Pay</span>
        </div>

        {step === "form" && (
          <>
            <div className="login-heading" style={{ width: "100%", maxWidth: 320 }}>
              <p className="login-welcome">Welcome</p>
              <h2>Request access</h2>
            </div>
            <form className="login-form" onSubmit={submitForm}>
              <label className="sr-only" htmlFor="reg-email">Work email</label>
              <input id="reg-email" className="login-field" type="email" placeholder="Work email address" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
              <button type="submit" className={`login-submit ${email.trim() ? "ready" : ""}`}>Send verification code</button>
            </form>
          </>
        )}

        {step === "verify" && (
          <>
            <div className="login-heading" style={{ width: "100%", maxWidth: 320 }}>
              <p className="login-welcome">Verify your email</p>
              <h2>Enter the 6-digit code</h2>
            </div>
            <form className="login-form" onSubmit={submitCode}>
              <p style={{ margin: 0, fontSize: 14, lineHeight: "22px", color: "#6a7781", textAlign: "center" }}>We sent a code to <b style={{ color: "#252c32" }}>{email}</b>.</p>
              <label className="sr-only" htmlFor="reg-code">Registration code</label>
              <input id="reg-code" className="login-field" inputMode="numeric" autoComplete="one-time-code" placeholder="000000" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} style={{ textAlign: "center", letterSpacing: "0.2em" }} />
              <button type="submit" className={`login-submit ${code.length === 6 ? "ready" : ""}`}>Verify email</button>
              <button type="button" className="login-show-password" style={{ position: "static", width: "auto", height: "auto", color: "#7856e4", textDecoration: "underline", fontSize: 14 }} onClick={() => setMessage("A new code was sent (demo).")}>Resend code</button>
            </form>
            <p className="login-demo-note">Demo code: <b>{DEMO_USER.mfaCode}</b></p>
          </>
        )}

        {step === "done" && (
          <>
            <div className="login-heading" style={{ width: "100%", maxWidth: 320 }}>
              <p className="login-welcome">Application received</p>
              <h2>You&apos;re on the list</h2>
            </div>
            <p style={{ margin: 0, fontSize: 16, lineHeight: "24px", color: "#6a7781", textAlign: "center", maxWidth: 334 }}>Thanks — your registration email is verified. In this demo, you can continue to sign in.</p>
            <div className="login-form" style={{ marginTop: 40 }}>
              <Link className={`login-submit ready`} href="/login" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>Continue to sign in</Link>
            </div>
          </>
        )}

        {message ? <p className="login-message" role="status">{message}</p> : null}
        <div className="login-footer">
          <p className="login-signup">Already have an account? <Link href="/login">Sign in.</Link></p>
        </div>
      </section>
    </main>
  );
}