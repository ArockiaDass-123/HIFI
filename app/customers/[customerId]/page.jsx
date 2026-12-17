"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { MerchantShell } from "../../components/MerchantShell";
import { CUSTOMERS } from "../../lib/demoData";

export default function CustomerDetailPage() {
  const params = useParams();
  const customer = CUSTOMERS.find((item) => item.id === params.customerId) || CUSTOMERS[0];
  const [open, setOpen] = useState(true);

  return (
    <MerchantShell title="Customers">
      <div className="page-stack">
        <Link className="back-link" href="/customers">Back to customers</Link>

        <section className="panel">
          <div className="panel-header">
            <div>
              <p className="panel-eyebrow">Customer</p>
              <h2 className="panel-title big">{customer.name}</h2>
              <p className="panel-sub">{customer.email}</p>
            </div>
            <span className="pill ok">{customer.status}</span>
          </div>

          <dl className="detail-grid">
            <div><dt>Customer ID</dt><dd>{customer.id}</dd></div>
            <div><dt>Location</dt><dd>{customer.location}</dd></div>
            <div><dt>Created</dt><dd>{customer.created}</dd></div>
            <div><dt>Total spent</dt><dd>{customer.total}</dd></div>
            <div><dt>Payment method</dt><dd>{customer.method}</dd></div>
            <div><dt>Risk</dt><dd>{customer.risk}</dd></div>
          </dl>
        </section>

        <section className="panel">
          <button
            type="button"
            className="collapse-toggle"
            aria-expanded={open}
            aria-controls="customer-details"
            onClick={() => setOpen((value) => !value)}
          >
            <span>Customer details</span>
            <span aria-hidden="true">{open ? "−" : "+"}</span>
          </button>

          {open && (
            <div id="customer-details" className="collapse-body">
              <dl className="detail-grid">
                <div><dt>Billing email</dt><dd>{customer.email}</dd></div>
                <div><dt>Account type</dt><dd>Individual</dd></div>
                <div><dt>Preferred currency</dt><dd>USD</dd></div>
                <div><dt>Notes</dt><dd>Demo customer record for layout and workflow.</dd></div>
              </dl>
            </div>
          )}
        </section>

        <section className="panel">
          <h3 className="panel-title">Recent payments</h3>
          <div className="simple-table-wrap">
            <table className="simple-table">
              <thead><tr><th>DATE</th><th>DESCRIPTION</th><th>AMOUNT</th><th>STATUS</th></tr></thead>
              <tbody>
                <tr><td>Dec 30, 2023</td><td>Payment for Invoice</td><td>$140.13</td><td><span className="pill ok">Succeeded</span></td></tr>
                <tr><td>Nov 25, 2023</td><td>Payment for Invoice</td><td>$109.14</td><td><span className="pill ok">Succeeded</span></td></tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </MerchantShell>
  );
}
