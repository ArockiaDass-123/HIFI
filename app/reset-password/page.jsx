"use client";

import { useState } from "react";
import Link from "next/link";

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }
    // Demo only: a real app would send a reset link from a backend service.
    setMessage("If an account exists for this email, a reset link has been sent.");
  }

  return (
    <main className="reset-page">
      <section className="reset-card" aria-label="Reset your password">
        <div className="brand">
          <span className="brand-mark">H</span>
          <span><b>HIFI</b> Pay</span>
        </div>

        <h2>Reset your password</h2>

        <p className="reset-copy">
          Enter your email address and we will send you a link to reset your password.
        </p>

        <form className="reset-form" onSubmit={handleSubmit} autoComplete="off">
          <label className="sr-only" htmlFor="reset-email">Email address</label>
          <input id="reset-email" type="email" placeholder="Email address" value={email}
            onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          <button className="sign-in" type="submit">Send Email</button>
        </form>

        {message && <p className="reset-message" role="status">{message}</p>}

        <Link className="reset-return" href="/login">Return to sign in</Link>
      </section>
    </main>
  );
}
