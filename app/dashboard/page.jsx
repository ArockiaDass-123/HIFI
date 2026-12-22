"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { endSession, hasSession } from "../lib/demoAuth";
import { HifiWatermark } from "../components/HifiLogo";

function Icon({ name, size = 18 }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  const paths = {
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1z" fill="currentColor" stroke="none"/></>,
    wallet: <><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    card: <><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></>,
    payout: <><path d="M7 3v18M4 6l3-3 3 3M17 21V3m-3 15 3 3 3-3"/></>,
    user: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="9" r="3"/><path d="M6.5 19a6 6 0 0 1 11 0"/></>,
    book: <><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H21v17H6.5A2.5 2.5 0 0 0 4 21.5zM4 4.5v17M8 6h9M8 10h9"/></>,
    logout: <><path d="M10 17l5-5-5-5M15 12H3M21 3v18"/></>,
    chat: <><path d="M4 4h16v13H8l-4 3zM8 9h8M8 13h5"/></>,
    chevron: <path d="m6 9 6 6 6-6"/>
  };
  return <svg {...common}>{paths[name]}</svg>;
}

function Sparkline({ color, fill, variant = 0 }) {
  const paths = [
    "M1 31 C15 25 18 8 31 17 S48 7 61 10 S78 1 92 5 S112 0 127 3 S145 22 159 18",
    "M1 22 C14 19 20 3 34 5 S48 12 62 9 S80 17 92 13 S111 28 125 23 S143 35 159 32",
    "M1 24 C15 23 24 18 35 16 S52 3 68 7 S85 5 99 13 S119 17 132 24 S146 22 159 28"
  ];
  return <svg className="sparkline" viewBox="0 0 160 42" preserveAspectRatio="none"><defs><linearGradient id={`spark-${variant}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={fill} stopOpacity=".48"/><stop offset="1" stopColor={fill} stopOpacity=".08"/></linearGradient></defs><path d={`${paths[variant]} L159 42 L1 42Z`} fill={`url(#spark-${variant})`}/><path d={paths[variant]} fill="none" stroke={color} strokeWidth="1.1"/></svg>;
}

function RevenueChart() {
  return <svg className="revenue-chart" viewBox="0 0 590 275" preserveAspectRatio="none" role="img" aria-label="Revenue chart from November to April">
    <defs><linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a12e8" stopOpacity=".34"/><stop offset="1" stopColor="#7a12e8" stopOpacity=".04"/></linearGradient></defs>
    {[37,89,141,193].map(y=><line key={y} x1="48" x2="575" y1={y} y2={y} stroke="#e6e6e8" strokeDasharray="7 7"/>)}
    <text x="8" y="92">40 k</text><text x="8" y="194">20 k</text>
    <path d="M48 25 C60 55 65 7 80 36 S97 90 111 89 S122 44 139 57 S160 48 174 16 S193 40 205 20 S223 45 237 25 S252 90 267 82 S280 109 293 91 S306 130 319 138 S328 183 341 171 S352 209 365 178 S382 150 394 166 S408 184 422 167 S440 169 451 143 S467 121 478 72 S493 35 503 69 S515 89 526 84 S538 135 549 111 S564 137 575 129 L575 248 L48 248Z" fill="url(#revenueFill)"/>
    <path d="M48 25 C60 55 65 7 80 36 S97 90 111 89 S122 44 139 57 S160 48 174 16 S193 40 205 20 S223 45 237 25 S252 90 267 82 S280 109 293 91 S306 130 319 138 S328 183 341 171 S352 209 365 178 S382 150 394 166 S408 184 422 167 S440 169 451 143 S467 121 478 72 S493 35 503 69 S515 89 526 84 S538 135 549 111 S564 137 575 129" fill="none" stroke="#7100df" strokeWidth="1.25"/>
    {[[60,"Nov"],[160,"Dec"],[268,"Jan"],[367,"Feb"],[475,"Mar"],[560,"Apr"]].map(([x,t])=><text key={t} x={x} y="270" textAnchor="middle">{t}</text>)}
  </svg>;
}

const rows = [
  ["$6.99", false, "Mar 21, 2023, 3:52AM"],
  ["$5.99", true, "Mar 21, 2023, 3:50AM"],
  ["$4.00", true, "Mar 21, 2023, 3:36AM"],
  ["$4.00", false, "Mar 21, 2023, 3:35AM"]
];
function Transactions({ title }) {
  return <section className="transaction-card"><h2>{title}</h2><div className="table-head"><span>AMOUNT</span><span>DATE</span></div>{rows.map(([amount, success, date], i)=><div className="transaction-row" key={i}><strong className={!success && i===0 ? "muted-amount" : ""}>{amount}</strong><span className={`status ${success ? "success" : "failed"}`}>{success ? "✓" : "×"}</span><time>{date}</time></div>)}</section>;
}

function SalesChart() {
  const values = [[17,34],[11,49],[21,42],[14,43],[12,41],[12,43]];
  return <section className="sales-card"><div className="sales-title">Total Sales <span><i className="btc-dot"/> BTC <i className="usdc-dot"/> USDC</span></div><svg viewBox="0 0 430 190" className="sales-chart" aria-label="Total sales bar chart">
    {[25,60,95,130,165].map((y,i)=><g key={y}><line x1="34" x2="414" y1={y} y2={y} stroke="#e8e8eb" strokeDasharray="6 6"/><text x="3" y={y+3}>{50-i*10}K</text></g>)}
    {values.map(([a,b],i)=>{const x=42+i*72;return <g key={i}><line x1={x} x2={x} y1={165} y2={165-a*3} stroke="#d8c9f4" strokeWidth="5" strokeLinecap="round"/><line x1={x} x2={x} y1={165-a*3} y2={165-a*3-b*2.5} stroke="#6500e9" strokeWidth="5" strokeLinecap="round"/><text x={x} y="188" textAnchor="middle">{["Jan","Feb","Mar","Apr","May","Jun"][i]}</text></g>})}
    <rect x="196" y="28" width="58" height="30" rx="5" fill="#20252d"/><text x="225" y="40" textAnchor="middle" fill="white">BTC: 10K</text><text x="225" y="51" textAnchor="middle" fill="white">USDC: 30k</text>
  </svg></section>;
}

export default function DashboardPage() {
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(false);
  const [active, setActive] = useState("Dashboard");
  const [period, setPeriod] = useState("6 Months");
  const [periodOpen, setPeriodOpen] = useState(false);

  useEffect(() => {
    if (hasSession()) {
      setAuthenticated(true);
    } else {
      router.replace("/login");
    }
  }, [router]);

  const nav = [
    ["Dashboard","home","/dashboard"],
    ["Balances","wallet","/balances"],
    ["Customers","users","/customers"],
    ["Payments","card","/dashboard/payments"],
    ["Payouts","payout","/payouts"],
    ["My Account","user","/account"],
  ];
  if (!authenticated) return null;
  return <main className="dashboard-shell">
    <aside className="sidebar"><HifiWatermark /><nav>{nav.map(([label,icon,href])=>{ const isActive = label === "Dashboard"; return <Link key={label} href={href} className={`nav-item ${isActive?"active":""}`} aria-current={isActive?"page":undefined}><Icon name={icon}/><span>{label}</span></Link>; })}</nav><div className="sidebar-bottom"><button className="nav-item" type="button" onClick={()=>window.alert("Demo: documentation link is not connected.")}><Icon name="book"/><span>Documentation</span></button><button className="nav-item" type="button" onClick={()=>{endSession();router.replace("/login");}}><Icon name="logout"/><span>Log Out</span></button></div></aside>
    <section className="dashboard-main"><header className="topbar"><div>Nike</div><div className="topbar-actions"><button aria-label="Messages" onClick={()=>window.alert("Demo: messages panel is not connected.")}><Icon name="chat" size={19}/></button><button aria-label="Profile" onClick={()=>router.push("/account")}><Icon name="user" size={20}/></button></div></header>
      <div className="dashboard-content"><section className="stats-card">
        <article className="stat-item"><div><h3>Total Purchases</h3><p><span>↗</span> +32.6%</p><strong>7,890</strong></div><Sparkline color="#7b22d9" fill="#a96bea" variant={0}/></article>
        <article className="stat-item"><div><h3>Total Volume</h3><p><span>↗</span> +22.7%</p><strong>$72,190.13</strong></div><Sparkline color="#5681ed" fill="#83a9ff" variant={1}/></article>
        <article className="stat-item"><div><h3>Total Customers</h3><p><span>↗</span> +2.4%</p><strong>72</strong></div><Sparkline color="#f0b65c" fill="#ffd19a" variant={2}/></article>
      </section>
      <div className="dashboard-grid"><div className="left-column"><section className="overview-card"><div className="overview-top"><div><h2>Account Overview</h2><h3>Total Revenue <strong>$340,678.45 USD</strong></h3></div><div className="period-wrap"><button className="period-button" onClick={()=>setPeriodOpen(!periodOpen)}>{period}<Icon name="chevron" size={17}/></button>{periodOpen&&<div className="period-menu">{["1 Month","3 Months","6 Months","1 Year"].map(p=><button key={p} onClick={()=>{setPeriod(p);setPeriodOpen(false)}}>{p}</button>)}</div>}</div></div><RevenueChart/></section><SalesChart/></div><div className="right-column"><Transactions title="Payments"/><Transactions title="Payouts"/></div></div>
      </div>
    </section>
  </main>;
}
