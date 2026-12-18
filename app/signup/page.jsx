"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { registerAccount } from "../lib/demoAuth";

/*
  Sign-up (create credential) page.
  Visual design matches the sign-in page (same dark-wave background, card, typography).
  Auth/demo logic preserved.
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

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const emailValue = email.trim();
    if (!emailValue || !password || !confirmPassword) {
      setError("Please complete all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Use at least 8 characters for your password.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    const result = registerAccount(emailValue, password);
    if (!result.ok) {
      setError(result.message);
      return;
    }

    // Demo flow: the new credential is stored locally, then the user signs in.
    router.push("/login?created=1");
  }

  const canSubmit = email.trim().length > 0 && password.length > 0 && confirmPassword.length > 0;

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

      <section className="login-card" aria-label="Create your credential">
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
          <h2>Create your credential</h2>
        </div>

        <form className="login-form" onSubmit={handleSubmit} autoComplete="off">
          <label className="sr-only" htmlFor="signup-email">Email address</label>
          <input
            id="signup-email"
            name="email"
            className="login-field"
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />

          <label className="sr-only" htmlFor="signup-password">Password</label>
          <div className="login-password-wrap" style={{ marginTop: "40px" }}>
            <input
              id="signup-password"
              name="password"
              className="login-field"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
          </div>

          <label className="sr-only" htmlFor="signup-confirm">Confirm password</label>
          <div className="login-password-wrap" style={{ marginTop: "40px" }}>
            <input
              id="signup-confirm"
              name="confirmPassword"
              className="login-field"
              type={showPassword ? "text" : "password"}
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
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
            Create credential
          </button>
        </form>

        {error ? <p className="login-message" role="alert">{error}</p> : null}

        <div className="login-footer">
          <p className="login-signup">
            Already have an account? <Link href="/login">Sign in.</Link>
          </p>
        </div>
      </section>
    </main>
  );
}