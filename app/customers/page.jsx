"use client";

import Link from "next/link";
import { useState } from "react";
import { MerchantShell } from "../components/MerchantShell";
import { CUSTOMERS } from "../lib/demoData";

export default function CustomersPage() {
  const [query, setQuery] = useState("");

  const filtered = CUSTOMERS.filter((customer) => {
    const haystack = `${customer.name} ${customer.email}`.toLowerCase();
    return haystack.includes(query.toLowerCase());
  });

  return (
    <MerchantShell title="Customers">
      <div className="page-stack">
        <section className="panel">
          <div className="panel-header customers-header">
            <div>
              <h2 className="panel-title big">Customers</h2>
              <p className="panel-sub">People who have paid your business.</p>
            </div>
            <label className="search-field">
              <span className="sr-only">Search customers</span>
              <input
                type="search"
                placeholder="Search by name or email"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
          </div>

          <div className="simple-table-wrap">
            <table className="simple-table">
              <thead>
                <tr>
                  <th>CUSTOMER</th>
                  <th>EMAIL</th>
                  <th>LOCATION</th>
                  <th>TOTAL SPENT</th>
                  <th>STATUS</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((customer) => (
                  <tr key={customer.id}>
                    <td className="strong-cell">{customer.name}</td>
                    <td>{customer.email}</td>
                    <td>{customer.location}</td>
                    <td>{customer.total}</td>
                    <td><span className="pill ok">{customer.status}</span></td>
                    <td><Link className="table-link" href={`/customers/${customer.id}`}>View</Link></td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={6} className="empty-cell">No customers match that search.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </MerchantShell>
  );
}
