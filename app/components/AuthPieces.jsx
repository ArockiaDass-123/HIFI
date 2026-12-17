"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { startSession, verifyAccount } from "../lib/demoAuth";
import { DEMO_USER } from "../lib/demoData";

export function HifiBrand() {
  return (
    <div className="hifi-brand" aria-label="HIFI Pay">
      <span className="hifi-brand-rings" aria-hidden="true">
        <span />
        <span />
      </span>
      <span className="hifi-brand-wordmark"><strong>HIFI</strong> Pay</span>
    </div>
  );
}

export function SignInCard() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      setMessage("Enter your email address and password.");
      return;
    }

    if (!verifyAccount(email, password)) {
      setMessage("Invalid email or password.");
      return;
    }

    // Demo flow: real MFA would be issued by the server after password validation.
    window.sessionStorage.setItem("hifi-pending-email", email.trim().toLowerCase());
    setMessage("");
    router.push("/verify-authenticator");
  }

  function handleGoogle() {
    // Demo placeholder: wire this to OAuth in production.
    window.sessionStorage.setItem("hifi-pending-email", DEMO_USER.email);
    setMessage("Google sign-in is a demo placeholder. Continuing to verification.");
    router.push("/verify-authenticator?provider=google");
  }

  const isFilled = email.trim().length > 0 && password.trim().length > 0;

  return (
    <section className="sign-in-card" aria-label="Sign in to HIFI Pay">
      <HifiBrand />

      <div className="sign-in-heading">
        <p>Welcome</p>
        <h2>Sign in to HIFI Pay</h2>
      </div>

      <button type="button" className="google-signin" onClick={handleGoogle}>
        <span className="google-g" aria-hidden="true">G</span>
        <span>Sign in Using Google</span>
      </button>

      <div className="auth-divider" aria-hidden="true">
        <span />
        <em>or</em>
        <span />
      </div>

      <form className="sign-in-form" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="email">Email address</label>
        <input
          id="email"
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
        />

        <label className="sr-only" htmlFor="password">Password</label>
        <div className="password-wrap">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
          />
          <button type="button" className="show-password" onClick={() => setShowPassword((value) => !value)}>
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <button type="submit" className={`primary-auth-btn ${isFilled ? "ready" : ""}`}>Sign in</button>
      </form>

      {message ? <p className="auth-message" role="status">{message}</p> : null}

      <div className="auth-links">
        <Link href="/forgot-password">Forgot password?</Link>
        <p>Don't have an account? <Link href="/signup">Sign Up.</Link></p>
      </div>

      <p className="demo-note">Demo: <b>{DEMO_USER.email}</b> / <b>{DEMO_USER.password}</b> (MFA code: <b>{DEMO_USER.mfaCode}</b>)</p>
    </section>
  );
}
