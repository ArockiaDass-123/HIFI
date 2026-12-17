"use client";

import { useState } from "react";
import { MerchantShell } from "../components/MerchantShell";
import { MERCHANT, DEMO_USER } from "../lib/demoData";

export default function AccountPage() {
  const [name, setName] = useState("Nike Admin");
  const [savedName, setSavedName] = useState("Nike Admin");
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");

  function saveProfile(event) {
    event.preventDefault();
    if (!name.trim()) {
      setMessage("Name cannot be empty.");
      return;
    }
    setSavedName(name.trim());
    setEditing(false);
    setMessage("Profile saved (demo).");
  }

  return (
    <MerchantShell title="My Account">
      <div className="page-stack">
        <section className="panel">
          <div className="panel-header">
            <div>
              <p className="panel-eyebrow">Merchant account</p>
              <h2 className="panel-title big">{MERCHANT.legalName}</h2>
              <p className="panel-sub">Manage your profile, security, and bank details. Demo data only.</p>
            </div>
          </div>

          <div className="account-grid">
            <article className="account-card">
              <h3>Personal information</h3>
              {!editing ? (
                <>
                  <dl className="account-list">
                    <div><dt>Name</dt><dd>{savedName}</dd></div>
                    <div><dt>Email</dt><dd>{DEMO_USER.email}</dd></div>
                    <div><dt>Role</dt><dd>Owner</dd></div>
                  </dl>
                  <button type="button" className="secondary-action" onClick={() => { setEditing(true); setMessage(""); }}>Edit profile</button>
                </>
              ) : (
                <form className="account-form" onSubmit={saveProfile}>
                  <label>
                    <span>Name</span>
                    <input value={name} onChange={(e) => setName(e.target.value)} />
                  </label>
                  <label>
                    <span>Email</span>
                    <input value={DEMO_USER.email} disabled />
                  </label>
                  <div className="account-form-actions">
                    <button type="submit" className="primary-action small">Save</button>
                    <button type="button" className="secondary-action" onClick={() => { setName(savedName); setEditing(false); }}>Cancel</button>
                  </div>
                </form>
              )}
            </article>

            <article className="account-card">
              <h3>Security</h3>
              <dl className="account-list">
                <div><dt>Password</dt><dd>••••••••</dd></div>
                <div><dt>Authenticator (MFA)</dt><dd><span className="pill ok">Enabled</span></dd></div>
              </dl>
              <p className="panel-sub">Password and MFA changes are handled on the sign-in/reset flows in this demo.</p>
            </article>

            <article className="account-card">
              <h3>Bank account</h3>
              <dl className="account-list">
                <div><dt>Bank</dt><dd>Demo Bank</dd></div>
                <div><dt>Account</dt><dd>•••• 4242</dd></div>
                <div><dt>Currency</dt><dd>USD</dd></div>
              </dl>
              <p className="panel-sub">Bank changes require verification in production. Not connected in this demo.</p>
            </article>

            <article className="account-card">
              <h3>Team</h3>
              <dl className="account-list">
                <div><dt>Owner</dt><dd>{DEMO_USER.email}</dd></div>
                <div><dt>Members</dt><dd>1</dd></div>
              </dl>
              <p className="panel-sub">Invites and roles are shown as a placeholder in this build.</p>
            </article>
          </div>

          {message ? <p className="auth-message" role="status">{message}</p> : null}
        </section>
      </div>
    </MerchantShell>
  );
}
