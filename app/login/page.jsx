"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { startSession, verifyAccount } from "../lib/demoAuth";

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
    // Front-end demo authentication: replace this with your real API in production.
    setMessage("");
    startSession();
    window.location.assign("/dashboard");
  }

  return (
    <main className="login-page">
      <div className="wave-art" aria-hidden="true">
        <svg viewBox="0 0 1600 650" preserveAspectRatio="none">
          <defs>
            <linearGradient id="wave" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ed3f91" />
              <stop offset=".48" stopColor="#a52bba" />
              <stop offset="1" stopColor="#fa8a9e" />
            </linearGradient>
          </defs>
          {Array.from({ length: 17 }).map((_, i) => (
            <path key={i}
              d={`M -80 ${330 + i * 14} C 220 ${170 + i * 5}, 330 ${520 + i * 8}, 650 ${300 + i * 10} S 1030 ${170 + i * 15}, 1280 ${330 + i * 12} S 1480 ${460 + i * 7}, 1700 ${260 + i * 15}`}
              fill="none" stroke="url(#wave)" strokeWidth="1.5" opacity={0.22 + i * 0.018} />
          ))}
          <path d="M0 440 C260 300 390 600 650 390 S1040 240 1270 410 S1480 520 1600 360 L1600 650 L0 650Z"
            fill="#27045f" opacity=".22"/>
        </svg>
      </div>

      <section className="intro">
        <p className="eyebrow">Get started with</p>
        <h1><strong>HIFI</strong> Pay</h1>
        <p className="intro-copy">
          We are onboarding select merchants for H2 2023. Please fill out our onboarding form to request access and we will be in touch within 24 hours.
        </p>

        <div className="benefits">
          <article>
            <h2>Get Started Quickly</h2>
            <p><span>✓</span> Integrate with developer friendly API’s or pre-built solutions</p>
          </article>
          <article>
            <h2>Support Any Business Model</h2>
            <p><span>✓</span> From SAAS, marketplaces, e-commerce, to platforms - use HIFI to accelerate payments</p>
          </article>
          <article>
            <h2>Join The Forefront Of Payments</h2>
            <p><span>✓</span> Connect into over 300+ wallets and modernize your tech stack in under 5 minutes.</p>
          </article>
        </div>
      </section>

      <section className="login-card" aria-label="Sign in to HIFI Pay">
        <div className="brand">
          <span className="brand-mark">H</span>
          <span><b>HIFI</b> Pay</span>
        </div>
        <h2 className="welcome">Welcome</h2>
        <h3>Sign in to HIFI Pay</h3>

        <button className="google-button" type="button" onClick={() => setMessage("Google sign-in needs OAuth configuration.")}>
          <span className="google-g">G</span> Sign in Using Google
        </button>

        <div className="or"><span></span><em>or</em><span></span></div>

        <form onSubmit={handleSubmit} autoComplete="off">
          <label className="sr-only" htmlFor="email">Email address</label>
          <input id="email" type="email" placeholder="Email address" value={email}
            onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          <label className="sr-only" htmlFor="password">Password</label>
          <div className="password-wrap">
            <input id="password" type={showPassword ? "text" : "password"} placeholder="Password"
              value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
            <button className="show-password" type="button" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <button className="sign-in" type="submit">Sign in</button>
        </form>

        {message && <p className="form-message" role="status">{message}</p>}
        <button className="forgot" type="button"
          onClick={() => setMessage("Password reset needs a backend service. For this demo, sign in with the credential you created.")}>
          Forgot password?
        </button>
        <p className="signup">Don’t have an account? <Link href="/signup">Sign Up.</Link></p>
        <p className="demo-hint">Demo credential: <b>admin@hifipay.com</b> / <b>Hifi@1234</b></p>
      </section>
    </main>
  );
}