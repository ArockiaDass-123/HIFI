"use client";

import { MerchantShell } from "../components/MerchantShell";
import { BALANCE } from "../lib/demoData";

export default function BalancesPage() {
  return (
    <MerchantShell title="Balances">
      <div className="page-stack">
        <section className="panel">
          <div className="panel-header">
            <div>
              <p className="panel-eyebrow">USD balance</p>
              <h2 className="panel-title big">{BALANCE.available}</h2>
              <p className="panel-sub">Available to pay out</p>
            </div>
            <button type="button" className="primary-action" onClick={() => window.alert("Demo: payouts are not enabled.")}>Pay out</button>
          </div>
        </section>

        <div className="balance-grid">
          <section className="panel">
            <p className="panel-eyebrow">On the way to your bank</p>
            <h3 className="panel-title">{BALANCE.onTheWay}</h3>
            <p className="panel-sub">Estimated arrival in 2 business days.</p>
          </section>
          <section className="panel">
            <p className="panel-eyebrow">Estimated future payouts</p>
            <h3 className="panel-title">{BALANCE.estimatedPayout}</h3>
            <p className="panel-sub">Based on recent payment activity.</p>
          </section>
          <section className="panel">
            <p className="panel-eyebrow">Incoming</p>
            <h3 className="panel-title">{BALANCE.incoming}</h3>
            <p className="panel-sub">Payments processing to your balance.</p>
          </section>
          <section className="panel">
            <p className="panel-eyebrow">Outgoing</p>
            <h3 className="panel-title">{BALANCE.outgoing}</h3>
            <p className="panel-sub">Payouts and refunds.</p>
          </section>
        </div>

        <section className="panel">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">Recent balance activity</h2>
              <p className="panel-sub">A clear record of money moving in and out. This is demo data.</p>
            </div>
          </div>
          <div className="simple-table-wrap">
            <table className="simple-table">
              <thead><tr><th>DATE</th><th>TYPE</th><th>DESCRIPTION</th><th>AMOUNT</th></tr></thead>
              <tbody>
                <tr><td>Dec 30, 2023</td><td>Payment</td><td>Payment from jordan.mills@example.com</td><td className="amount-positive">+$140.13</td></tr>
                <tr><td>Dec 28, 2023</td><td>Payout</td><td>ACH payout to •••• 4242</td><td>-$12,500.00</td></tr>
                <tr><td>Dec 25, 2023</td><td>Payment</td><td>Payment from alex.chen@example.com</td><td className="amount-positive">+$200.17</td></tr>
                <tr><td>Dec 21, 2023</td><td>Payout</td><td>ACH payout to •••• 4242</td><td>-$9,200.00</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </MerchantShell>
  );
}
