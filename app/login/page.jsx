"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { verifyAccount } from "../lib/demoAuth";
import { DEMO_USER } from "../lib/demoData";

/*
  Sign-in page (/login and /sign-in alias).
  Visual baseline: "2FA SIGN UP FINAL FLOW-Complete" — Sign-in empty (1467:28003).
  Frame: 1512 x 982. Card: (884,154,452,745). Onboarding column: (176,154,435,592).
  Auth logic/validation/session/MFA routing preserved (demo).
*/
const BENEFITS = [
  {
    title: "Get Started Quickly",
    text: "Integrate with developer friendly API\u2019s or pre-built solutions",
  },
  {
    title: "Support Any Business Model",
    text: "From SAAS, marketplaces, e-commerce, to platforms - use HIFI to accelerate payments",
  },
  {
    title: "Join The Forefront Of Payments",
    text: "Connect into over 300+ wallets and modernize your tech stack in under 5 minutes.",
  },
];

function CheckIcon() {
  return (
    <svg className="login-benefit-icon" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <circle cx="10" cy="10" r="8.5" fill="none" stroke="#F7F5FF" strokeWidth="1.2" />
      <path d="M6 10.2 8.7 13 14.2 7.4" fill="none" stroke="#F7F5FF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("created") === "1") {
      setMessage("Credential created. Sign in with your new email and password.");
    }
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setMessage("Please enter your email address and password.");
      return;
    }
    if (!verifyAccount(email.trim(), password)) {
      setMessage("Invalid email or password.");
      return;
    }
    // Demo flow: password passed, then require authenticator verification.
    window.sessionStorage.setItem("hifi-pending-email", email.trim().toLowerCase());
    setMessage("");
    router.push("/verify-authenticator");
  }

  function handleGoogleSignIn() {
    // Demo placeholder: wire to real OAuth in production.
    window.sessionStorage.setItem("hifi-pending-email", DEMO_USER.email);
    setMessage("Google sign-in is a demo placeholder. Continuing to verification.");
    router.push("/verify-authenticator?provider=google");
  }

  const canSubmit = email.trim().length > 0 && password.trim().length > 0;

  return (
    <main className="login-page">
      {/* Background artwork layer. Spec calls for exact Figma dark-wave artwork
          (4096x2384 source, image layer at -176,0 sized 1689.21x982, FILL).
          Original isolated artwork asset is not present in repo; using a
          positioned gradient+wave approximation clipped to viewport. */}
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
            <path
              key={i}
              d={`M -80 ${430 + i * 18} C 260 ${180 + i * 10}, 520 ${700 + i * 12}, 860 ${360 + i * 14} S 1260 ${180 + i * 16}, 1500 ${430 + i * 14} S 1720 ${640 + i * 8}, 1800 ${320 + i * 16}`}
              fill="none"
              stroke="url(#loginLine)"
              strokeWidth="1.2"
              opacity={0.12 + i * 0.018}
            />
          ))}
        </svg>
      </div>

      <section className="login-marketing" aria-label="HIFI Pay onboarding">
        <p className="login-eyebrow">Get started with</p>
        <h1 className="login-hero" aria-label="HIFI Pay">
          <span className="login-hero-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="img" focusable="false">
              <circle cx="9" cy="12" r="7" />
              <circle cx="15" cy="12" r="7" />
            </svg>
          </span>
          <span className="login-hero-wordmark">
            <span className="login-hero-hifi">HIFI</span>
            <span className="login-hero-pay"> Pay</span>
          </span>
        </h1>
        <p className="login-lead">
          We are onboarding select merchants for H2 2023. Please fill out our onboarding form to request access and we will be in touch within 24 hours.
        </p>

        <div className="login-benefits" aria-label="Benefits">
          {BENEFITS.map((item) => (
            <div className="login-benefit" key={item.title}>
              <h2 className="login-benefit-title">{item.title}</h2>
              <div className="login-benefit-row">
                <CheckIcon />
                <p className="login-benefit-text">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="login-card" aria-label="Sign in to HIFI Pay">
        <div className="login-brand" aria-label="HIFI Pay">
          <span className="login-brand-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="img" focusable="false">
              <circle cx="9" cy="12" r="7" />
              <circle cx="15" cy="12" r="7" />
            </svg>
          </span>
          <span className="login-brand-name"><b>HIFI</b> Pay</span>
        </div>

        <div className="login-heading">
          <p className="login-welcome">Welcome</p>
          <h2>Sign in to HIFI Pay</h2>
        </div>

        <button className="login-google-btn" type="button" onClick={handleGoogleSignIn}>
          <span className="login-google-g" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="24" height="24" focusable="false">
              <path fill="#4285F4" d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.5c-.2 1.3-1 2.4-2.1 3.1v2.6h3.4c2-1.8 3-4.5 3-7.5Z"/>
              <path fill="#34A853" d="M12 22c2.8 0 5.2-.9 6.9-2.5l-3.4-2.6c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.7v2.7C4.4 19.7 7.9 22 12 22Z"/>
              <path fill="#FBBC05" d="M6.2 13.6c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V6.9H2.7A10 10 0 0 0 2 11.6c0 1.6.4 3.2 1.1 4.7l3.1-2.7Z"/>
              <path fill="#EA4335" d="M12 5.9c1.5 0 2.9.5 4 1.6l3-3C17.2 2.9 14.8 2 12 2 7.9 2 4.4 4.3 2.7 7.9l3.5 2.7c.8-2.5 3.1-4.7 5.8-4.7Z"/>
            </svg>
          </span>
          <span className="login-google-label">Sign in Using Google</span>
        </button>

        <div className="login-divider" aria-hidden="true">
          <span />
          <p>or</p>
          <span />
        </div>

        <form className="login-form" onSubmit={handleSubmit} autoComplete="off">
          <label className="sr-only" htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            className="login-field"
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="off"
            required
          />

          <label className="sr-only" htmlFor="password">Password</label>
          <div className="login-password-wrap">
            <input
              id="password"
              name="password"
              className="login-field"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
            <button
              className="login-show-password"
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((v) => !v)}
            >
              {showPassword ? (
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
                  <path d="M3 3l18 18" />
                  <path d="M10.58 10.58a2 2 0 102.83 2.83" />
                  <path d="M9.36 5.37A9.77 9.77 0 0112 5c5 0 9.27 3.11 11 7-0.73 1.64-1.84 3.08-3.22 4.22M6.61 6.61C4.62 7.86 3.07 9.73 2 12c1.73 3.89 6 7 10 7a9.77 9.77 0 005.39-1.61" strokeLinecap="round"/>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
                  <path d="M2 12s3.64-7 10-7 10 7 10 7-3.64 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="2.7" />
                </svg>
              )}
            </button>
          </div>

          <button className={`login-submit ${canSubmit ? "ready" : ""}`} type="submit">
            Sign in
          </button>
        </form>

        {message ? <p className="login-message" role="status">{message}</p> : null}
        <p className="login-demo-note">Demo: <b>{DEMO_USER.email}</b> / <b>{DEMO_USER.password}</b> (MFA: <b>{DEMO_USER.mfaCode}</b>)</p>

        <div className="login-footer">
          <Link className="login-forgot" href="/forgot-password">Forgot password?</Link>
          <p className="login-signup">
            Don&apos;t have an account? <Link href="/signup">Sign Up.</Link>
          </p>
        </div>
      </section>
    </main>
  );
}