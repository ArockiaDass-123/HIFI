"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { verifyAccount } from "../lib/demoAuth";
import { DEMO_USER } from "../lib/demoData";

/*
  Sign-in page (/login and /sign-in alias).
  Layout follows the provided Figma measurements (1512 x 982 dark sign-in):
  - marketing block starts at (176, 154)
  - card starts at (884, 154), size 452 x 745, radius 16, fill #F9F9F7
  Copy/casing is preserved as specified.
*/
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
      <div className="login-wave" aria-hidden="true">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="none">
          <defs>
            <linearGradient id="loginLine" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f15f9a" />
              <stop offset="45%" stopColor="#b53cbf" />
              <stop offset="100%" stopColor="#f7b0b8" />
            </linearGradient>
          </defs>
          {Array.from({ length: 18 }).map((_, i) => (
            <path
              key={i}
              d={`M -120 ${420 + i * 16} C 240 ${220 + i * 7}, 420 ${700 + i * 10}, 760 ${380 + i * 12} S 1180 ${220 + i * 18}, 1450 ${420 + i * 14} S 1660 ${620 + i * 8}, 1800 ${340 + i * 16}`}
              fill="none"
              stroke="url(#loginLine)"
              strokeWidth="1.4"
              opacity={0.18 + i * 0.015}
            />
          ))}
        </svg>
      </div>

      <section className="login-marketing">
        <p className="login-eyebrow">INTRODUCING</p>
        <h1 className="login-hero">
          <span className="login-hero-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="img">
              <circle cx="9" cy="12" r="7" />
              <circle cx="15" cy="12" r="7" />
            </svg>
          </span>
          <span className="login-hero-wordmark"><b>HIFI</b> <span className="login-hero-pay">Pay</span></span>
        </h1>
        <p className="login-lead">
          Get paid fast and fair. <span>Transparent pricing,</span> with no hidden fees
        </p>
        <p className="login-sub">Credit cards. Stablecoins. Receive USD</p>
      </section>

      <section className="login-card" aria-label="Sign in to HIFI Pay">
        <div className="login-brand" aria-label="HIFI Pay">
          <span className="login-brand-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="img">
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
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path fill="#4285F4" d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.5c-.2 1.3-1 2.4-2.1 3.1v2.6h3.4c2-1.8 3-4.5 3-7.5Z"/>
              <path fill="#34A853" d="M12 22c2.8 0 5.2-.9 6.9-2.5l-3.4-2.6c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.7v2.7C4.4 19.7 7.9 22 12 22Z"/>
              <path fill="#FBBC05" d="M6.2 13.6c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V6.9H2.7A10 10 0 0 0 2 11.6c0 1.6.4 3.2 1.1 4.7l3.1-2.7Z"/>
              <path fill="#EA4335" d="M12 5.9c1.5 0 2.9.5 4 1.6l3-3C17.2 2.9 14.8 2 12 2 7.9 2 4.4 4.3 2.7 7.9l3.5 2.7c.8-2.5 3.1-4.7 5.8-4.7Z"/>
            </svg>
          </span>
          <span>Sign in Using Google</span>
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
              {showPassword ? "Hide" : "Show"}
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
            Don’t have an account? <Link href="/signup">Sign Up.</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
