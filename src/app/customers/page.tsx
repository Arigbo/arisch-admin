'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';


const customers = [
  { id: 1, name: 'Amaka Johnson',   email: 'amaka@email.com',   phone: '+234 801 234 5678', orders: 6, spent: '₦320,000', joined: 'Jan 2026', status: 'Active' },
  { id: 2, name: 'Chidi Okafor',    email: 'chidi@email.com',   phone: '+234 802 345 6789', orders: 4, spent: '₦195,000', joined: 'Feb 2026', status: 'Active' },
  { id: 3, name: 'Ngozi Adeyemi',   email: 'ngozi@email.com',   phone: '+234 803 456 7890', orders: 9, spent: '₦580,000', joined: 'Dec 2025', status: 'Active' },
  { id: 4, name: 'Tunde Bello',     email: 'tunde@email.com',   phone: '+234 804 567 8901', orders: 2, spent: '₦90,000',  joined: 'Mar 2026', status: 'Active' },
  { id: 5, name: 'Funke Ade',       email: 'funke@email.com',   phone: '+234 805 678 9012', orders: 5, spent: '₦275,000', joined: 'Jan 2026', status: 'Active' },
  { id: 6, name: 'Blessing Obi',    email: 'blessing@email.com',phone: '+234 806 789 0123', orders: 3, spent: '₦148,000', joined: 'Apr 2026', status: 'Active' },
  { id: 7, name: 'Emeka Nwosu',     email: 'emeka@email.com',   phone: '+234 807 890 1234', orders: 1, spent: '₦25,000',  joined: 'Apr 2026', status: 'Inactive' },
  { id: 8, name: 'Sade Williams',   email: 'sade@email.com',    phone: '+234 808 901 2345', orders: 7, spent: '₦412,000', joined: 'Nov 2025', status: 'Active' },
  { id: 9, name: 'Kemi Osei',       email: 'kemi@email.com',    phone: '+234 809 012 3456', orders: 4, spent: '₦220,000', joined: 'Feb 2026', status: 'Active' },
  { id: 10, name: 'Babatunde Lawal',email: 'bab@email.com',     phone: '+234 810 123 4567', orders: 3, spent: '₦195,000', joined: 'Mar 2026', status: 'Active' },
];

export default function CustomersPage() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<typeof customers[0] | null>(null);


  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  const totalRevenue = customers.reduce((sum, c) => sum + parseInt(c.spent.replace(/[₦,]/g, '')), 0);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Customers</h1>
          <p className="page-subtitle">{customers.length} registered customers · ₦{totalRevenue.toLocaleString()} total lifetime value</p>
        </div>
        <button className="btn btn-secondary" onClick={() => alert('Export coming soon')}>
          ⬇ Export
        </button>
      </div>

      {/* Summary cards */}
      <div className="stats-grid section-gap">
        {[
          { label: 'Total Customers', value: customers.length, icon: '👥', color: 'var(--info)' },
          { label: 'Active Customers', value: customers.filter(c => c.status === 'Active').length, icon: '✅', color: 'var(--success)' },
          { label: 'Avg. Order Value', value: '₦82,300', icon: '💳', color: 'var(--primary)' },
          { label: 'New This Month', value: 3, icon: '🆕', color: 'var(--warning)' },
        ].map((s, i) => (
          <div key={i} className="stat-card" style={{ ['--stat-color' as any]: s.color }}>
            <div className="stat-top">
              <span className="stat-label">{s.label}</span>
              <div className="stat-icon" style={{ background: `${s.color}18` }}>{s.icon}</div>
            </div>
            <div className="stat-value">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
          <div className="search-bar">
            <span style={{ color: 'var(--text-muted)' }}>🔍</span>
            <input
              placeholder="Search customers…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Customer</th>
                <th>Phone</th>
                <th>Orders</th>
                <th>Total Spent</th>
                <th>Joined</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => (
                <tr key={c.id}>
                  <td className="text-muted">{i + 1}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <div style={{
                        width: 34, height: 34, borderRadius: '50%',
                        background: 'var(--primary-light)', color: 'var(--primary)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 700, fontSize: '0.85rem', flexShrink: 0,
                      }}>
                        {c.name.charAt(0)}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600 }}>{c.name}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{c.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-muted">{c.phone}</td>
                  <td style={{ fontWeight: 600 }}>{c.orders}</td>
                  <td style={{ fontWeight: 700 }}>{c.spent}</td>
                  <td className="text-muted">{c.joined}</td>
                  <td>
                    <span className={`badge ${c.status === 'Active' ? 'badge-success' : 'badge-muted'}`}>
                      {c.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-secondary btn-sm" onClick={() => setSelected(c)}>
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer detail drawer */}
      {selected && (
        <div
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
            zIndex: 100, display: 'flex', justifyContent: 'flex-end',
          }}
          onClick={() => setSelected(null)}
        >
          <div
            style={{
              width: 400, background: 'var(--bg-card)', height: '100%',
              padding: '2rem', overflowY: 'auto',
              boxShadow: '-4px 0 24px rgba(0,0,0,0.15)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
              <h2 style={{ fontWeight: 800 }}>Customer Profile</h2>
              <button className="btn btn-secondary btn-sm" onClick={() => setSelected(null)}>✕</button>
            </div>

            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <div style={{
                width: 72, height: 72, borderRadius: '50%',
                background: 'var(--primary-light)', color: 'var(--primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 800, fontSize: '1.8rem', margin: '0 auto 0.75rem',
              }}>
                {selected.name.charAt(0)}
              </div>
              <h3 style={{ fontWeight: 700 }}>{selected.name}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{selected.email}</p>
            </div>

            <div className="divider" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', marginTop: '1rem' }}>
              {[
                { label: 'Phone', value: selected.phone },
                { label: 'Total Orders', value: String(selected.orders) },
                { label: 'Total Spent', value: selected.spent },
                { label: 'Member Since', value: selected.joined },
                { label: 'Account Status', value: selected.status },
              ].map((row) => (
                <div key={row.label} className="flex-between" style={{ paddingBottom: '0.875rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>{row.label}</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{row.value}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem' }}>
              <button className="btn btn-secondary" style={{ flex: 1 }}
                onClick={() => window.location.href = `mailto:${selected.email}`}
              >
                📧 Email
              </button>
              <button
                className="btn btn-primary"
                style={{ flex: 1 }}
                onClick={() => {
                  setSelected(null);
                  router.push(`/orders?customer=${encodeURIComponent(selected.name)}`);
                }}
              >
                View Orders
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
