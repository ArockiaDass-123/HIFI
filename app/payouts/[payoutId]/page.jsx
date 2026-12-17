"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { MerchantShell } from "../../components/MerchantShell";
import { PAYOUTS } from "../../lib/demoData";

export default function PayoutDetailPage() {
  const params = useParams();
  const payout = PAYOUTS.find((item) => item.id === params.payoutId) || PAYOUTS[0];

  return (
    <MerchantShell title="Payouts">
      <div className="page-stack">
        <Link className="back-link" href="/payouts">Back to payouts</Link>
        <section className="panel">
          <div className="panel-header">
            <div>
              <p className="panel-eyebrow">Payout details</p>
              <h2 className="panel-title big">{payout.amount}</h2>
              <p className="panel-sub">
                <span className={`pill ${payout.status === "Paid" ? "ok" : "warn"}`}>{payout.status}</span>
              </p>
            </div>
            <button type="button" className="secondary-action" onClick={() => window.print()}>Export / Print</button>
          </div>

          <dl className="detail-grid">
            <div><dt>Payout ID</dt><dd>{payout.id}</dd></div>
            <div><dt>Date</dt><dd>{payout.date}</dd></div>
            <div><dt>Arrival</dt><dd>{payout.arrival}</dd></div>
            <div><dt>Method</dt><dd>{payout.method}</dd></div>
            <div><dt>Bank account</dt><dd>{payout.bank}</dd></div>
            <div><dt>Fee</dt><dd>{payout.fee}</dd></div>
            <div><dt>Net</dt><dd>{payout.net}</dd></div>
          </dl>
        </section>

        <section className="panel">
          <h3 className="panel-title">Timeline</h3>
          <ul className="timeline">
            <li><b>Payout created</b><span>{payout.date}</span></li>
            <li><b>Sent to bank</b><span>{payout.date}</span></li>
            <li><b>{payout.status === "Paid" ? "Paid out" : "In transit"}</b><span>{payout.arrival}</span></li>
          </ul>
        </section>
      </div>
    </MerchantShell>
  );
}
