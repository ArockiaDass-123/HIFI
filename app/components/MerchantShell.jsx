"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { endSession } from "../lib/demoAuth";
import { MERCHANT, NAV_ITEMS } from "../lib/demoData";
import { Icon } from "./Icons";

/*
  Shared merchant workspace shell.

  Used by the new portal pages (Balances, Payouts, Customers, My Account).
  The existing Dashboard and Payments pages keep their own layouts because they
  were already built to match their Figma measurements — changing them would
  risk visual regressions.

  To change the sidebar links, edit NAV_ITEMS in app/lib/demoData.js.
  To change colors/spacing, edit the "Shared merchant workspace shell" section
  in app/globals.css.
*/
export function MerchantSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  function isActive(href) {
    // Treat a route and its detail pages as active (e.g. /payouts/po_1001).
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname === href || pathname.startsWith(href + "/");
  }

  function handleLogout() {
    endSession();
    router.replace("/login");
  }

  return (
    <aside className="merchant-sidebar">
      <Link className="merchant-brand" href="/dashboard" aria-label="HIFI Pay home">
        <span className="merchant-brand-symbol" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none">
            <circle cx="9" cy="12" r="7" stroke="currentColor" strokeWidth="2" />
            <circle cx="15" cy="12" r="7" stroke="currentColor" strokeWidth="2" />
          </svg>
        </span>
        <span><b>HIFI</b> Pay</span>
      </Link>

      <nav className="merchant-nav" aria-label="Merchant navigation">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`merchant-nav-item ${active ? "active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <Icon name={item.icon} size={20} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="merchant-nav-bottom">
        <button className="merchant-nav-item" type="button" onClick={() => window.alert("Demo: documentation link is not connected.")}>
          <Icon name="book" size={20} />
          <span>Documentation</span>
        </button>
        <button className="merchant-nav-item" type="button" onClick={handleLogout}>
          <Icon name="logout" size={20} />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
}

export function MerchantHeader({ title = MERCHANT.name }) {
  return (
    <header className="merchant-header">
      <h1>{title}</h1>
      <div className="merchant-header-actions">
        <button type="button" aria-label="Contact" onClick={() => window.alert("Demo: contact panel is not connected.")}>
          <Icon name="mail" size={22} />
        </button>
        <button type="button" aria-label="Profile" onClick={() => window.alert("Demo: profile menu is not connected.")}>
          <Icon name="user" size={22} />
        </button>
      </div>
    </header>
  );
}

export function MerchantShell({ title, children }) {
  return (
    <div className="merchant-shell">
      <MerchantSidebar />
      <main className="merchant-main">
        <MerchantHeader title={title} />
        <div className="merchant-content">{children}</div>
      </main>
    </div>
  );
}
