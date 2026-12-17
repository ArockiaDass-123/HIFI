"use client";

import { useState } from "react";
import Link from "next/link";
import { HifiBrand } from "../components/AuthPieces";

/*
  Wallet checkout (demo).
  Reference assets (737x641 unless noted):
  - Get Started Modal.png / Email.png / Email-1.png
  - Select Wallet.png / Select Wallet-1.png / Wallet Connect.png / Group 4413.png
  - Group 4415.png / Group 4416.png (739x641)
  - Select Wallet-2.png (556x463, processing state)
  - Select Wallet-3.png (487x398)

  This implementation keeps the real workflow states:
  method selection -> review + consent -> processing.
  No real wallet connection, no real funds movement.
*/
const METHODS = [
  { id: "email", label: "Email" },
  { id: "coinbase", label: "Coinbase" },
  { id: "metamask", label: "Metamask" },
  { id: "walletconnect", label: "Wallet Connect" },
];

export default function WalletCheckoutPage() {
  const [step, setStep] = useState("method"); // method | review | processing
  const [method, setMethod] = useState("email");
  const [agreed, setAgreed] = useState(false);
  const [message, setMessage] = useState("");

  function continueToReview() {
    setMessage("");
    setStep("review");
  }

  function confirmPayment() {
    if (!agreed) {
      setMessage("Please agree to the Terms of Service and Privacy Policy to continue.");
      return;
    }
    setMessage("");
    setStep("processing");
  }

  const selectedLabel = METHODS.find((item) => item.id === method)?.label || "Email";

  return (
    <main className="wallet-page">
      <div className="wallet-dialog" role="dialog" aria-label="HIFI Pay wallet checkout">
        <aside className="wallet-rail">
          <div className="wallet-rail-brand">
            <HifiBrand />
          </div>

          <p className="wallet-rail-title">Pay with</p>
          <div className="wallet-methods">
            {METHODS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`wallet-method ${method === item.id ? "active" : ""}`}
                onClick={() => {
                  setMethod(item.id);
                  setStep("method");
                  setMessage("");
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          <p className="wallet-rail-note">
            Demo checkout. No real wallet connection or funds movement.
          </p>
        </aside>

        <section className="wallet-panel">
          <div className="wallet-panel-header">
            <div>
              <p className="panel-eyebrow">Checkout</p>
              <h1>{step === "processing" ? "Payment Processing..." : "Complete your payment"}</h1>
            </div>
            <Link className="wallet-close" href="/dashboard" aria-label="Close checkout">×</Link>
          </div>

          {step !== "processing" && (
            <div className="wallet-order">
              <div className="wallet-order-row"><span>Merchant</span><b>Nike</b></div>
              <div className="wallet-order-row"><span>Order total</span><b>$140.13 USD</b></div>
              <div className="wallet-order-row"><span>Network fee</span><b>$0.00</b></div>
              <div className="wallet-order-row total"><span>Total due</span><b>$140.13 USD</b></div>
            </div>
          )}

          {step === "method" && (
            <div className="wallet-step">
              <p className="wallet-step-label">Selected method</p>
              <div className="wallet-selected">
                <span className="wallet-selected-dot" aria-hidden="true" />
                <div>
                  <b>{selectedLabel}</b>
                  <p>
                    {method === "email"
                      ? "Pay using your email-linked account."
                      : `Connect your ${selectedLabel} wallet to continue (demo).`}
                  </p>
                </div>
              </div>

              <label className="wallet-field">
                <span>Account / wallet</span>
                <input
                  type="text"
                  defaultValue={method === "email" ? "jordan.mills@example.com" : ""}
                  placeholder={method === "email" ? "Email address" : "Wallet address (demo)"}
                  autoComplete="off"
                />
              </label>

              <button type="button" className="primary-auth-btn ready" onClick={continueToReview}>
                Continue
              </button>
            </div>
          )}

          {step === "review" && (
            <div className="wallet-step">
              <p className="wallet-step-label">Review and confirm</p>
              <div className="wallet-review-box">
                <p><span>Method</span><b>{selectedLabel}</b></p>
                <p><span>Amount</span><b>$140.13 USD</b></p>
                <p><span>Account</span><b>{method === "email" ? "jordan.mills@example.com" : "Connected wallet (demo)"}</b></p>
              </div>

              <label className="wallet-consent">
                <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                <span>
                  I agree to the{" "}
                  <button type="button" className="inline-link" onClick={() => window.alert("Demo: Terms of Service would open here.")}>Terms of Service</button>
                  {" "}and{" "}
                  <button type="button" className="inline-link" onClick={() => window.alert("Demo: Privacy Policy would open here.")}>Privacy Policy</button>.
                </span>
              </label>

              {/* Accessible equivalent of the Figma "Slide to complete payment" control.
                  It looks like a slide track, but it is a real button so keyboard and
                  screen-reader users can activate it directly. */}
              <button
                type="button"
                className={`slide-confirm ${agreed ? "ready" : ""}`}
                onClick={confirmPayment}
                aria-label="Slide to complete payment"
              >
                <span className="slide-confirm-knob" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
                <span className="slide-confirm-text">Slide to complete payment</span>
              </button>
              <p className="demo-note">Keyboard accessible: press Enter/Space on this control (demo).</p>

              <button type="button" className="secondary-auth-btn" onClick={() => setStep("method")}>Back</button>
            </div>
          )}

          {step === "processing" && (
            <div className="wallet-processing">
              <div className="wallet-spinner" aria-hidden="true" />
              <p className="wallet-processing-title">Processing your payment</p>
              <p className="wallet-processing-copy">
                Please don’t close this window. This is a demo state — no real transaction is being submitted.
              </p>
              <div className="wallet-review-box">
                <p><span>Method</span><b>{selectedLabel}</b></p>
                <p><span>Amount</span><b>$140.13 USD</b></p>
              </div>
              <Link className="secondary-auth-btn link-btn" href="/dashboard">Return to dashboard</Link>
            </div>
          )}

          {message ? <p className="auth-message" role="status">{message}</p> : null}
        </section>
      </div>
    </main>
  );
}
