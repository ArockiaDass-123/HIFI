"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { registerAccount } from "../lib/demoAuth";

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
      setError("Please complete all three fields.");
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

  return (
    <main className="signup-page">
      <section className="signup-card" aria-label="Create credential">
        <div className="brand">
          <span className="brand-mark">H</span>
          <span><b>HIFI</b> Pay</span>
        </div>
        <h2>Create your credential</h2>
        <p className="signup-subtitle">Set up your merchant sign-in. You will use these details to open the dashboard.</p>

        <form onSubmit={handleSubmit} autoComplete="off">
          <label className="sr-only" htmlFor="signup-email">Email address</label>
          <input id="signup-email" type="email" placeholder="Email address" value={email}
            onChange={(e) => setEmail(e.target.value)} autoComplete="email" />

          <label className="sr-only" htmlFor="signup-password">Password</label>
          <div className="password-wrap">
            <input id="signup-password" type={showPassword ? "text" : "password"} placeholder="Password"
              value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
          </div>

          <label className="sr-only" htmlFor="signup-confirm">Confirm password</label>
          <div className="password-wrap">
            <input id="signup-confirm" type={showPassword ? "text" : "password"} placeholder="Confirm password"
              value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} autoComplete="new-password" />
            <button className="show-password" type="button" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button className="sign-in" type="submit">Create credential</button>
        </form>

        {error && <p className="form-message" role="alert">{error}</p>}
        <p className="signup-note">Already have an account? <Link href="/login">Sign in.</Link></p>
      </section>
    </main>
  );
}
