"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { endSession, hasSession } from "../../lib/demoAuth";

const NAV = [
  { label: "Dashboard", href: "/dashboard", icon: "home" },
  { label: "Balances", href: "/balances", icon: "wallet" },
  { label: "Customers", href: "/customers", icon: "users" },
  { label: "Payments", href: "/dashboard/payments", icon: "card" },
  { label: "Payouts", href: "/payouts", icon: "payout" },
  { label: "My Account", href: "/account", icon: "user" },
];

function Icon({ name, size = 24, className = "" }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, className };
  const p = {
    home: <><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.8V21h13V9.8"/></>,
    wallet: <><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5z"/><path d="M3 9h18"/><path d="M16.5 14h1"/></>,
    users: <><path d="M15.5 19v-1.2a3.3 3.3 0 0 0-3.3-3.3H6.8a3.3 3.3 0 0 0-3.3 3.3V19"/><circle cx="9.5" cy="8.2" r="2.7"/><path d="M20.5 19v-1a2.8 2.8 0 0 0-2.2-2.7"/><path d="M14.8 5.7a2.7 2.7 0 0 1 0 5.2"/></>,
    card: <><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 9h19"/></>,
    payout: <><path d="M7 7h10l-2.5-2.5M17 17H7l2.5 2.5"/></>,
    user: <><circle cx="12" cy="8" r="3.2"/><path d="M5 19.2c0-3.2 2.7-5.7 7-5.7s7 2.5 7 5.7"/></>,
    book: <><path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v15H7a2.5 2.5 0 0 0-2.5 2.5z"/><path d="M4.5 5.5v13"/></>,
    logout: <><path d="M9 21H5.5A1.5 1.5 0 0 1 4 19.5v-15A1.5 1.5 0 0 1 5.5 3H9"/><path d="M16 16l4-4-4-4"/><path d="M20 12H9"/></>,
    mail: <><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5z"/><path d="m4 7 8 6 8-6"/></>,
    funnel: <><path d="M3 5h18l-7 8v5l-4 2v-7L3 5z"/></>,
    plusCircle: <><circle cx="12" cy="12" r="8.5"/><path d="M12 8.5v7M8.5 12h7"/></>,
    x: <><path d="M7 7l10 10M17 7 7 17"/></>,
    clock: <><circle cx="12" cy="12" r="7.5"/><path d="M12 8v4l2.5 1.5"/></>,
    check: <><circle cx="12" cy="12" r="7.5"/><path d="m9 12 2 2 4-5"/></>,
    xCircle: <><circle cx="12" cy="12" r="7.5"/><path d="m9 9 6 6M15 9l-6 6"/></>,
    chevLeft: <path d="m14 7-5 5 5 5"/>,
    chevRight: <path d="m10 7 5 5-5 5"/>,
    chevDown: <path d="m7 9 5 5 5-5"/>,
  };
  return <svg {...common}>{p[name]}</svg>;
}

const BASE_ROWS = [
  { date: "Jan 06, 2023", status: "Pending", invoiceAmount: "$140.13", invoiceDescription: "Payment for Invoice", nikeAmount: "$140.13", nikeDescription: "Nike Air Max Sneakers" },
  { date: "Dec 30, 2023", status: "Succeeded", invoiceAmount: "$12.83", invoiceDescription: "Payment for Invoice", nikeAmount: "$1,122.83", nikeDescription: "Nike Pro Combat Dri-FIT T-shirt" },
  { date: "Dec 25, 2023", status: "Succeeded", invoiceAmount: "$200.17", invoiceDescription: "Interest", nikeAmount: "$200.17", nikeDescription: "Nike ZoomX Vaporfly Running Shoes" },
  { date: "Dec 23, 2023", status: "Canceled", invoiceAmount: "$159.25", invoiceDescription: "Interest", nikeAmount: "$159.25", nikeDescription: "Nike+ Membership" },
  { date: "Dec 16, 2023", status: "Succeeded", invoiceAmount: "$307.29", invoiceDescription: "Payment for Invoice", nikeAmount: "$307.29", nikeDescription: "Custom Nike Metcon 6 Training Shoes" },
  { date: "Dec 09, 2023", status: "Succeeded", invoiceAmount: "$105.98", invoiceDescription: "Payment for Invoice", nikeAmount: "$105.98", nikeDescription: "Nike HyperElite Basketball Purchase" },
  { date: "Dec 02, 2023", status: "Succeeded", invoiceAmount: "$208.38", invoiceDescription: "Payment for Invoice", nikeAmount: "$208.38", nikeDescription: "Nike SB Dunk Low Pro Skate Shoes" },
  { date: "Nov 25, 2023", status: "Succeeded", invoiceAmount: "$109.14", invoiceDescription: "Payment for Invoice", nikeAmount: "$109.14", nikeDescription: "Nike Air Zoom Pegasus 38 Shield" },
  { date: "Nov 17, 2023", status: "Succeeded", invoiceAmount: "$98.97", invoiceDescription: "Payment for Invoice", nikeAmount: "$98.97", nikeDescription: "Nike Therma-FIT ADV Tech Pack" },
  { date: "Nov 10, 2023", status: "Succeeded", invoiceAmount: "$105.20", invoiceDescription: "Payment for Invoice", nikeAmount: "$105.20", nikeDescription: "Nike Vision Sunglasses - Sports" },
];

const NIKE_EMAILS = [
  "jordan.mills@example.com", "alex.chen@example.com", "samira.patel@example.com",
  "casey.brooks@example.com", "morgan.lee@example.com", "taylor.nguyen@example.com",
  "devon.price@example.com", "riley.parker@example.com", "jamie.rivera@example.com", "avery.kim@example.com"
];

function parseDate(dateStr) {
  // Fixed display time 3:00 PM. Use a stable local-less parse.
  return new Date(`${dateStr} 15:00:00 GMT-0500`);
}
const MOCK_NOW = new Date("2023-12-31T15:00:00-05:00");

function buildRecords() {
  const records = [];
  // Page 1: exact rows
  BASE_ROWS.forEach((row, i) => {
    records.push({
      id: `p1-${i}`,
      ...row,
      invoiceCustomer: "email.example@hifipay.com",
      nikeCustomer: NIKE_EMAILS[i],
      dateTime: parseDate(row.date),
    });
  });
  // Remaining 50 mock rows for pagination/status testing
  const extra = [
    ["Nov 02, 2023","Succeeded","$88.10","Payment for Invoice","$88.10","Nike Air Force 1 Low"],
    ["Oct 28, 2023","Failed","$54.00","Payment for Invoice","$54.00","Nike Dri-FIT Socks Pack"],
    ["Oct 21, 2023","Succeeded","$230.00","Payment for Invoice","$230.00","Nike Tech Fleece Hoodie"],
    ["Oct 14, 2023","Refunded","$75.50","Payment for Invoice","$75.50","Nike Court Legacy Shoes"],
    ["Oct 07, 2023","Succeeded","$19.99","Interest","$19.99","Nike Headband"],
    ["Sep 30, 2023","Canceled","$140.13","Payment for Invoice","$140.13","Nike Air Max Sneakers"],
    ["Sep 23, 2023","Succeeded","$64.25","Payment for Invoice","$64.25","Nike Running Shorts"],
    ["Sep 16, 2023","Failed","$300.00","Payment for Invoice","$300.00","Nike Mercurial Boots"],
    ["Sep 09, 2023","Succeeded","$42.00","Payment for Invoice","$42.00","Nike Training Gloves"],
    ["Sep 02, 2023","Succeeded","$510.00","Payment for Invoice","$510.00","Nike Golf Bag"],
    ["Aug 26, 2023","Pending","$130.40","Payment for Invoice","$130.40","Nike Sportswear Tee"],
    ["Aug 19, 2023","Succeeded","$92.75","Interest","$92.75","Nike Yoga Mat"],
    ["Aug 12, 2023","Refunded","$210.00","Payment for Invoice","$210.00","Nike Air Jordan 1 Mid"],
    ["Aug 05, 2023","Succeeded","$33.30","Payment for Invoice","$33.30","Nike Water Bottle"],
    ["Jul 29, 2023","Succeeded","$250.00","Payment for Invoice","$250.00","Nike Trail Jacket"],
    ["Jul 22, 2023","Failed","$18.60","Payment for Invoice","$18.60","Nike Wristbands"],
    ["Jul 15, 2023","Succeeded","$120.00","Payment for Invoice","$120.00","Nike Swim Goggles"],
    ["Jul 08, 2023","Succeeded","$67.90","Payment for Invoice","$67.90","Nike Backpack"],
    ["Jul 01, 2023","Canceled","$99.00","Interest","$99.00","Nike Cap"],
    ["Jun 24, 2023","Succeeded","$145.00","Payment for Invoice","$145.00","Nike Blazer Mid"],
    ["Jun 17, 2023","Succeeded","$58.20","Payment for Invoice","$58.20","Nike Pro Shorts"],
    ["Jun 10, 2023","Pending","$400.00","Payment for Invoice","$400.00","Nike Alphafly 2"],
    ["Jun 03, 2023","Succeeded","$27.45","Payment for Invoice","$27.45","Nike Crew Socks"],
    ["May 27, 2023","Refunded","$160.00","Payment for Invoice","$160.00","Nike Windrunner Jacket"],
    ["May 20, 2023","Succeeded","$83.00","Payment for Invoice","$83.00","Nike Training Top"],
    ["May 13, 2023","Succeeded","$112.99","Payment for Invoice","$112.99","Nike Revolution 6"],
    ["May 06, 2023","Failed","$49.50","Payment for Invoice","$49.50","Nike Gym Sack"],
    ["Apr 29, 2023","Succeeded","$205.00","Payment for Invoice","$205.00","Nike Phantom Football"],
    ["Apr 22, 2023","Succeeded","$71.10","Interest","$71.10","Nike Sweatbands"],
    ["Apr 15, 2023","Canceled","$134.00","Payment for Invoice","$134.00","Nike Court Vision Low"],
    ["Apr 08, 2023","Succeeded","$96.40","Payment for Invoice","$96.40","Nike Running Tank"],
    ["Apr 01, 2023","Succeeded","$188.00","Payment for Invoice","$188.00","Nike Metcon 8"],
    ["Mar 25, 2023","Pending","$59.99","Payment for Invoice","$59.99","Nike Duffle Bag"],
    ["Mar 18, 2023","Succeeded","$220.00","Payment for Invoice","$220.00","Nike Air Zoom Structure"],
    ["Mar 11, 2023","Refunded","$35.00","Payment for Invoice","$35.00","Nike Hat"],
    ["Mar 04, 2023","Succeeded","$77.77","Payment for Invoice","$77.77","Nike Leggings"],
    ["Feb 25, 2023","Succeeded","$143.00","Payment for Invoice","$143.00","Nike Free Run 5.0"],
    ["Feb 18, 2023","Failed","$66.60","Payment for Invoice","$66.60","Nike Slides"],
    ["Feb 11, 2023","Succeeded","$310.00","Payment for Invoice","$310.00","Nike ACG Jacket"],
    ["Feb 04, 2023","Succeeded","$24.99","Interest","$24.99","Nike Ankle Socks"],
    ["Jan 28, 2023","Canceled","$175.00","Payment for Invoice","$175.00","Nike Dunk High Retro"],
    ["Jan 21, 2023","Succeeded","$89.95","Payment for Invoice","$89.95","Nike Yoga Pants"],
    ["Jan 14, 2023","Succeeded","$52.00","Payment for Invoice","$52.00","Nike Swim Cap"],
    ["Jan 07, 2023","Pending","$260.00","Payment for Invoice","$260.00","Nike Zoom Fly 5"],
    ["Dec 31, 2022","Succeeded","$118.00","Payment for Invoice","$118.00","Nike Heritage Backpack"],
    ["Dec 24, 2022","Refunded","$44.00","Payment for Invoice","$44.00","Nike Mini Ball"],
    ["Dec 17, 2022","Succeeded","$199.99","Payment for Invoice","$199.99","Nike Pegasus Trail 4"],
    ["Dec 10, 2022","Succeeded","$73.25","Payment for Invoice","$73.25","Nike Hoodie"],
    ["Dec 03, 2022","Failed","$15.00","Payment for Invoice","$15.00","Nike Laces Pack"],
    ["Nov 26, 2022","Succeeded","$225.00","Payment for Invoice","$225.00","Nike Air Max 90"],
  ];
  extra.forEach((r, i) => {
    records.push({
      id: `p${i + 2}`,
      date: r[0],
      status: r[1],
      invoiceAmount: r[2],
      invoiceDescription: r[3],
      nikeAmount: r[2],
      nikeDescription: r[4],
      invoiceCustomer: "email.example@hifipay.com",
      nikeCustomer: NIKE_EMAILS[i % NIKE_EMAILS.length],
      dateTime: parseDate(r[0]),
    });
  });
  return records;
}
const ALL_RECORDS = buildRecords();

function StatusBadge({ status }) {
  const map = {
    Pending: { icon: "clock", className: "pending" },
    Succeeded: { icon: "check", className: "succeeded" },
    Canceled: { icon: "xCircle", className: "canceled" },
    Failed: { icon: "xCircle", className: "failed" },
    Refunded: { icon: "check", className: "refunded" },
  };
  const m = map[status] || map.Pending;
  return (
    <span className={`status-badge ${m.className}`}>
      <Icon name={m.icon} size={16} />
      <span>{status}</span>
    </span>
  );
}

function Pagination({ page, totalPages, onChange }) {
  const windowSize = 5;
  let start = Math.max(1, page - Math.floor(windowSize / 2));
  let end = start + windowSize - 1;
  if (end > totalPages) { end = totalPages; start = Math.max(1, end - windowSize + 1); }
  const pages = [];
  for (let i = start; i <= end; i++) pages.push(i);
  return (
    <div className="payments-pagination" aria-label="Pagination">
      <button className="page-arrow" aria-label="Previous page" disabled={page === 1} onClick={() => onChange(page - 1)}>
        <Icon name="chevLeft" size={16} />
      </button>
      {pages.map((n) => (
        <button key={n} className={`page-num ${n === page ? "active" : ""}`} aria-label={`Page ${n}`} aria-current={n === page ? "page" : undefined} onClick={() => onChange(n)}>{n}</button>
      ))}
      <button className="page-arrow" aria-label="Next page" disabled={page === totalPages} onClick={() => onChange(page + 1)}>
        <Icon name="chevRight" size={16} />
      </button>
    </div>
  );
}

function PaymentsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [ready, setReady] = useState(false);

  // fixture controls (for visual review states)
  const shell = searchParams.get("shell") === "gradient" ? "gradient" : "split";
  const fixture = searchParams.get("fixture") === "nike" ? "nike" : "invoice";
  const initial = searchParams.get("state") || "default"; // default | hoverFilter | menu | menuHover | dateSelected | dateHover

  const [activeTab, setActiveTab] = useState("All");
  const [page, setPage] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dateFilterAdded, setDateFilterAdded] = useState(false);
  const [dateChipHover, setDateChipHover] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [appliedDate, setAppliedDate] = useState(null); // { value: 7, unit: 'days' }
  const [draftValue, setDraftValue] = useState("7");
  const [draftUnit, setDraftUnit] = useState("days");
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const editorRef = useRef(null);
  const chipRef = useRef(null);

  useEffect(() => {
    if (!hasSession()) { router.replace("/login"); return; }
    setReady(true);
  }, [router]);

  // Apply URL-driven visual states for review.
  useEffect(() => {
    setMenuOpen(initial === "menu" || initial === "menuHover");
    setDateFilterAdded(initial === "dateSelected" || initial === "dateHover");
    setDateChipHover(initial === "dateHover");
    if (initial === "dateSelected" || initial === "dateHover") {
      setAppliedDate(null);
      setEditorOpen(false);
    }
  }, [initial]);

  useEffect(() => {
    function onDoc(e) {
      if (menuOpen && menuRef.current && !menuRef.current.contains(e.target) && buttonRef.current && !buttonRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
      if (editorOpen && editorRef.current && !editorRef.current.contains(e.target) && chipRef.current && !chipRef.current.contains(e.target)) {
        setEditorOpen(false);
      }
    }
    function onKey(e) {
      if (e.key === "Escape") { setMenuOpen(false); setEditorOpen(false); }
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, [menuOpen, editorOpen]);

  const filtered = useMemo(() => {
    let rows = ALL_RECORDS;
    if (activeTab !== "All") rows = rows.filter((r) => r.status === activeTab);
    if (appliedDate) {
      const ms = appliedDate.value * 24 * 60 * 60 * 1000;
      const cutoff = new Date(MOCK_NOW.getTime() - ms);
      rows = rows.filter((r) => r.dateTime >= cutoff && r.dateTime <= MOCK_NOW);
    }
    return rows;
  }, [activeTab, appliedDate]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / 10));
  const safePage = Math.min(page, totalPages);
  const pageRows = filtered.slice((safePage - 1) * 10, safePage * 10);

  function setTab(tab) { setActiveTab(tab); setPage(1); }
  function openMenu() { setMenuOpen((v) => !v); setEditorOpen(false); }
  function chooseDate() { setDateFilterAdded(true); setMenuOpen(false); setPage(1); }
  function clearFilters() { setDateFilterAdded(false); setAppliedDate(null); setEditorOpen(false); setPage(1); }
  function openEditor() { setDraftValue(String(appliedDate?.value ?? 7)); setDraftUnit(appliedDate?.unit ?? "days"); setEditorOpen((v) => !v); }
  function applyDate() {
    const n = Math.max(1, parseInt(draftValue || "7", 10) || 7);
    setAppliedDate({ value: n, unit: draftUnit });
    setEditorOpen(false);
    setPage(1);
  }

  if (!ready) return null;

  const showDateStrip = dateFilterAdded;
  const forceFilterHover = initial === "hoverFilter";
  const forceMenuDateHover = initial === "menuHover";
  const tabs = ["All", "Succeeded", "Refunded", "Failed"];
  const isNike = fixture === "nike";

  return (
    <main className={`payments-shell ${shell === "gradient" ? "shell-gradient" : "shell-split"}`}>
      <aside className="payments-sidebar">
        <div className="payments-brand" aria-label="HIFI Pay">
          <span className="payments-brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none"><circle cx="9" cy="12" r="7" stroke="currentColor" strokeWidth="2"/><circle cx="15" cy="12" r="7" stroke="currentColor" strokeWidth="2"/></svg>
          </span>
          <span className="payments-brand-name"><b>HIFI</b> Pay</span>
        </div>
        <nav className="payments-nav" aria-label="Primary">
          {NAV.map((item) => {
            const active = item.label === "Payments";
            return (
              <Link key={item.label} href={item.href} className={`payments-nav-item ${active ? "active" : ""}`} aria-current={active ? "page" : undefined}>
                <Icon name={item.icon} size={24} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="payments-nav-bottom">
          <button className="payments-nav-item" type="button" onClick={() => { /* no destination in scope */ }}>
            <Icon name="book" size={24} />
            <span>Documentation</span>
          </button>
          <button className="payments-nav-item" type="button" onClick={() => { endSession(); router.replace("/login"); }}>
            <Icon name="logout" size={24} />
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      <section className="payments-main">
        <header className="payments-topbar">
          <div className="payments-topbar-title">Nike</div>
          <div className="payments-topbar-actions">
            <button type="button" className="topbar-icon-btn" aria-label="Contact"><Icon name="mail" size={24} /></button>
            <button type="button" className="topbar-icon-btn" aria-label="Profile"><Icon name="user" size={24} /></button>
          </div>
        </header>

        <div className="payments-content">
          <div className="payments-title-band">
            <h1>Payments</h1>
          </div>

          <div className="payments-body">
            <div className={`payments-area ${showDateStrip ? "has-date-strip" : ""}` }>
              <div className="payments-tabs-row">
                <div className="payments-tabs" role="tablist" aria-label="Payment status">
                  {tabs.map((tab) => (
                    <button key={tab} role="tab" aria-selected={activeTab === tab} className={`payments-tab ${activeTab === tab ? "active" : ""}`} onClick={() => setTab(tab)}>
                      <span className="payments-tab-label">{tab}</span>
                    </button>
                  ))}
                </div>

                <div className="add-filters-wrap">
                  <button ref={buttonRef} type="button" className={`add-filters-btn ${forceFilterHover ? "force-hover" : ""}`} aria-haspopup="menu" aria-expanded={menuOpen} onClick={openMenu}>
                    <Icon name="funnel" size={16} />
                    <span>Add filters</span>
                  </button>
                  {menuOpen && (
                    <div ref={menuRef} className="filter-menu" role="menu" aria-label="Add filters">
                      <div className="filter-menu-pointer" aria-hidden="true" />
                      <button role="menuitem" type="button" className={`filter-menu-item ${forceMenuDateHover ? "force-hover" : ""}`} onClick={chooseDate}>
                        Date
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {showDateStrip && (
                <div className="date-filter-strip">
                  <div className="date-filter-left">
                    <div className="date-chip-wrap">
                      <button ref={chipRef} type="button" className={`date-chip ${dateChipHover ? "force-hover" : ""}`} aria-haspopup="dialog" aria-expanded={editorOpen} onClick={openEditor}>
                        <Icon name="plusCircle" size={16} />
                        <span>Date</span>
                      </button>
                      {editorOpen && (
                        <div ref={editorRef} className="date-editor" role="dialog" aria-label="Date filter">
                          <div className="date-editor-header">
                            <span>Date</span>
                          </div>
                          <div className="date-editor-field">
                            <div className="date-editor-label">Starting from</div>
                            <div className="date-editor-select">
                              <span>Filter by Date</span>
                              <Icon name="chevDown" size={16} />
                            </div>
                          </div>
                          <div className="date-editor-row">
                            <div className="date-editor-select small"><span>is in the last</span><Icon name="chevDown" size={14} /></div>
                            <input className="date-editor-input" aria-label="Number of days" value={draftValue} onChange={(e) => setDraftValue(e.target.value.replace(/[^0-9]/g, ""))} inputMode="numeric" />
                            <div className="date-editor-select small"><span>{draftUnit}</span><Icon name="chevDown" size={14} /></div>
                          </div>
                          <div className="date-editor-tz">
                            <span className="tz-label">Time zone:</span>
                            <button type="button" className="tz-radio" aria-pressed="true"><span className="tz-dot" />EDT</button>
                            <button type="button" className="tz-radio muted" aria-pressed="false"><span className="tz-dot empty" />UTC</button>
                          </div>
                          <button type="button" className="date-apply-btn" onClick={applyDate}>Apply</button>
                        </div>
                      )}
                    </div>
                  </div>
                  <button type="button" className="clear-filters-btn" onClick={clearFilters}>
                    <Icon name="x" size={16} />
                    <span>Clear filters</span>
                  </button>
                </div>
              )}

              <div className="payments-table-wrap" role="region" aria-label="Payments table">
                <table className="payments-table">
                  <thead>
                    <tr>
                      <th className="col-amount">AMOUNT</th>
                      <th className="col-currency" aria-label="Currency"></th>
                      <th className="col-status" aria-label="Status"></th>
                      <th className="col-description">DESCRIPTION</th>
                      <th className="col-customer">CUSTOMER</th>
                      <th className="col-date">DATE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pageRows.length === 0 ? (
                      <tr className="empty-row"><td colSpan={6}>No payments match the selected filters.</td></tr>
                    ) : pageRows.map((row) => (
                      <tr key={row.id}>
                        <td className="col-amount amount-cell">{isNike ? row.nikeAmount : row.invoiceAmount}</td>
                        <td className="col-currency currency-cell">USD</td>
                        <td className="col-status"><StatusBadge status={row.status} /></td>
                        <td className="col-description description-cell">{isNike ? row.nikeDescription : row.invoiceDescription}</td>
                        <td className="col-customer customer-cell">{isNike ? row.nikeCustomer : row.invoiceCustomer}</td>
                        <td className="col-date date-cell">{row.date}, 3:00 PM</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="payments-footer">
                <div className="payments-count" aria-live="polite">{filtered.length} Payments</div>
                <Pagination page={safePage} totalPages={totalPages} onChange={setPage} />
                <div className="payments-footer-spacer" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}


export default function PaymentsPage() {
  return <Suspense fallback={<div style={{minHeight:'100vh',background:'#fff'}} />}><PaymentsPageContent /></Suspense>;
}
