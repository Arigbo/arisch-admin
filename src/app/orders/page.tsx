'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';


const allOrders = [
  { id: '#ORD-001', customer: 'Amaka Johnson',  email: 'amaka@email.com',  product: 'Premium Ankara Roll',      amount: '₦45,000',  status: 'Delivered',  date: '26 Apr 2026', items: 2 },
  { id: '#ORD-002', customer: 'Chidi Okafor',   email: 'chidi@email.com',  product: 'Royal Gold Silk',          amount: '₦65,000',  status: 'Processing', date: '26 Apr 2026', items: 1 },
  { id: '#ORD-003', customer: 'Ngozi Adeyemi',  email: 'ngozi@email.com',  product: 'Professional Tailor Set',  amount: '₦120,000', status: 'Shipped',    date: '25 Apr 2026', items: 3 },
  { id: '#ORD-004', customer: 'Tunde Bello',    email: 'tunde@email.com',  product: 'Classic Cotton Roll',      amount: '₦30,000',  status: 'Pending',    date: '25 Apr 2026', items: 1 },
  { id: '#ORD-005', customer: 'Funke Ade',      email: 'funke@email.com',  product: 'Velvet Soft Finish',       amount: '₦55,000',  status: 'Delivered',  date: '24 Apr 2026', items: 1 },
  { id: '#ORD-006', customer: 'Blessing Obi',   email: 'blessing@email.com', product: 'Lace Embroidery Set',   amount: '₦88,000',  status: 'Pending',    date: '24 Apr 2026', items: 2 },
  { id: '#ORD-007', customer: 'Emeka Nwosu',    email: 'emeka@email.com',  product: 'Precision Cutting Shears', amount: '₦25,000', status: 'Cancelled',  date: '23 Apr 2026', items: 1 },
  { id: '#ORD-008', customer: 'Sade Williams',  email: 'sade@email.com',   product: 'Gold Thread Bundle',       amount: '₦18,000',  status: 'Delivered',  date: '22 Apr 2026', items: 4 },
  { id: '#ORD-009', customer: 'Kemi Osei',      email: 'kemi@email.com',   product: 'Premium Ankara Roll',      amount: '₦90,000',  status: 'Shipped',    date: '21 Apr 2026', items: 2 },
  { id: '#ORD-010', customer: 'Babatunde Lawal', email: 'bab@email.com',  product: 'Royal Gold Silk',           amount: '₦130,000', status: 'Processing', date: '20 Apr 2026', items: 2 },
];

const statusStyle: Record<string, string> = {
  Delivered:  'badge-success',
  Processing: 'badge-info',
  Shipped:    'badge-gold',
  Pending:    'badge-warning',
  Cancelled:  'badge-danger',
};

const allStatuses = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

export default function OrdersPage() {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('customer') ?? '');
  const [filter, setFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState<typeof allOrders[0] | null>(null);


  const filtered = allOrders.filter((o) => {
    const matchSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filter === 'All' || o.status === filter;
    return matchSearch && matchStatus;
  });

  const counts: Record<string, number> = { All: allOrders.length };
  allStatuses.slice(1).forEach((s) => {
    counts[s] = allOrders.filter((o) => o.status === s).length;
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Orders</h1>
          <p className="page-subtitle">{allOrders.length} total orders · {counts['Pending']} pending</p>
        </div>
        <button className="btn btn-secondary" onClick={() => alert('Export CSV coming soon')}>
          ⬇ Export
        </button>
      </div>

      {/* Status filter tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {allStatuses.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            style={{
              padding: '0.4rem 1rem',
              borderRadius: 99,
              border: filter === s ? '1.5px solid var(--primary)' : '1.5px solid var(--border)',
              background: filter === s ? 'var(--primary-light)' : 'var(--bg-card)',
              color: filter === s ? 'var(--primary-hover)' : 'var(--text-muted)',
              fontWeight: 600,
              fontSize: '0.8rem',
              cursor: 'pointer',
              transition: 'all 0.18s ease',
            }}
          >
            {s} <span style={{ opacity: 0.7 }}>({counts[s] ?? 0})</span>
          </button>
        ))}
      </div>

      <div className="card">
        {/* Search bar */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
          <div className="search-bar">
            <span style={{ color: 'var(--text-muted)' }}>🔍</span>
            <input
              placeholder="Search orders or customers…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Items</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8}>
                    <div className="empty-state">
                      <div className="empty-state-icon">🔎</div>
                      <div className="empty-state-title">No orders found</div>
                      <p className="text-muted">Try adjusting your search or filters.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((o) => (
                  <tr key={o.id}>
                    <td><span style={{ fontWeight: 600, color: 'var(--primary)' }}>{o.id}</span></td>
                    <td>
                      <div style={{ fontWeight: 500 }}>{o.customer}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{o.email}</div>
                    </td>
                    <td>{o.product}</td>
                    <td>{o.items}</td>
                    <td style={{ fontWeight: 700 }}>{o.amount}</td>
                    <td><span className={`badge ${statusStyle[o.status] ?? 'badge-muted'}`}>{o.status}</span></td>
                    <td className="text-muted">{o.date}</td>
                    <td>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setSelectedOrder(o)}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order detail drawer */}
      {selectedOrder && (
        <div
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
            zIndex: 100, display: 'flex', justifyContent: 'flex-end',
          }}
          onClick={() => setSelectedOrder(null)}
        >
          <div
            style={{
              width: 420, background: 'var(--bg-card)', height: '100%',
              padding: '2rem', overflowY: 'auto',
              boxShadow: '-4px 0 24px rgba(0,0,0,0.15)',
              animation: 'fadeInUp 0.25s ease-out',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
              <h2 style={{ fontWeight: 800, fontSize: '1.1rem' }}>Order Detail</h2>
              <button className="btn btn-secondary btn-sm" onClick={() => setSelectedOrder(null)}>✕ Close</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <InfoRow label="Order ID" value={selectedOrder.id} gold />
              <InfoRow label="Customer" value={selectedOrder.customer} />
              <InfoRow label="Email" value={selectedOrder.email} />
              <InfoRow label="Product" value={selectedOrder.product} />
              <InfoRow label="Items" value={String(selectedOrder.items)} />
              <InfoRow label="Amount" value={selectedOrder.amount} bold />
              <InfoRow label="Date" value={selectedOrder.date} />
              <div className="divider" />
              <div>
                <p style={{ fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.5rem' }}>STATUS</p>
                <span className={`badge ${statusStyle[selectedOrder.status] ?? 'badge-muted'}`}>
                  {selectedOrder.status}
                </span>
              </div>
              <div className="divider" />
              <p style={{ fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.5rem' }}>UPDATE STATUS</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {['Pending', 'Processing', 'Shipped', 'Delivered'].map((s) => (
                  <button key={s} className="btn btn-secondary btn-sm">{s}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function InfoRow({ label, value, gold, bold }: { label: string; value: string; gold?: boolean; bold?: boolean }) {
  return (
    <div className="flex-between" style={{ paddingBottom: '0.75rem', borderBottom: '1px solid var(--border)' }}>
      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>{label}</span>
      <span style={{
        fontSize: '0.875rem',
        fontWeight: bold ? 700 : 500,
        color: gold ? 'var(--primary)' : 'var(--text-main)',
      }}>{value}</span>
    </div>
  );
}
