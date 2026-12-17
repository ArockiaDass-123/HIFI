"use client";

import Link from "next/link";
import { MerchantShell } from "../components/MerchantShell";
import { PAYOUTS } from "../lib/demoData";

export default function PayoutsPage() {
  return (
    <MerchantShell title="Payouts">
      <div className="page-stack">
        <section className="panel">
          <div className="panel-header">
            <div>
              <h2 className="panel-title big">Payouts</h2>
              <p className="panel-sub">Track money sent to your bank account.</p>
            </div>
          </div>

          <div className="simple-table-wrap">
            <table className="simple-table">
              <thead><tr><th>DATE</th><th>STATUS</th><th>DESTINATION</th><th>AMOUNT</th><th></th></tr></thead>
              <tbody>
                {PAYOUTS.map((payout) => (
                  <tr key={payout.id}>
                    <td>{payout.date}</td>
                    <td><span className={`pill ${payout.status === "Paid" ? "ok" : "warn"}`}>{payout.status}</span></td>
                    <td>{payout.method} {payout.bank}</td>
                    <td className="strong-cell">{payout.amount}</td>
                    <td><Link className="table-link" href={`/payouts/${payout.id}`}>View</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </MerchantShell>
  );
}
