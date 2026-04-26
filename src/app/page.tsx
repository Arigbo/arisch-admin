'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const stats = [
  {
    label: 'Total Revenue',
    value: '₦2,841,500',
    change: '+18.2%',
    dir: 'up',
    icon: '💰',
    color: 'var(--primary)',
    iconBg: 'var(--primary-light)',
  },
  {
    label: 'Total Orders',
    value: '348',
    change: '+12.5%',
    dir: 'up',
    icon: '🛒',
    color: 'var(--info)',
    iconBg: 'var(--info-light)',
  },
  {
    label: 'Active Products',
    value: '64',
    change: '+4',
    dir: 'up',
    icon: '📦',
    color: 'var(--success)',
    iconBg: 'var(--success-light)',
  },
  {
    label: 'Pending Orders',
    value: '12',
    change: '-3',
    dir: 'down',
    icon: '⏳',
    color: 'var(--warning)',
    iconBg: 'var(--warning-light)',
  },
];

const recentOrders = [
  { id: '#ORD-001', customer: 'Amaka Johnson', product: 'Premium Ankara Roll', amount: '₦45,000', status: 'Delivered', date: '26 Apr 2026' },
  { id: '#ORD-002', customer: 'Chidi Okafor',  product: 'Royal Gold Silk',     amount: '₦65,000', status: 'Processing', date: '26 Apr 2026' },
  { id: '#ORD-003', customer: 'Ngozi Adeyemi', product: 'Professional Tailor Set', amount: '₦120,000', status: 'Shipped', date: '25 Apr 2026' },
  { id: '#ORD-004', customer: 'Tunde Bello',   product: 'Classic Cotton Roll', amount: '₦30,000', status: 'Pending', date: '25 Apr 2026' },
  { id: '#ORD-005', customer: 'Funke Ade',     product: 'Velvet Soft Finish',  amount: '₦55,000', status: 'Delivered', date: '24 Apr 2026' },
];

const topProducts = [
  { name: 'Premium Ankara Roll', sales: 82, revenue: '₦3,690,000', cat: 'Materials' },
  { name: 'Royal Gold Silk',     sales: 61, revenue: '₦3,965,000', cat: 'Fabrics' },
  { name: 'Professional Tailor Set', sales: 44, revenue: '₦5,280,000', cat: 'Equipment' },
  { name: 'Velvet Soft Finish',  sales: 37, revenue: '₦2,035,000', cat: 'Fabrics' },
];

const activity = [
  { icon: '🆕', text: 'New order #ORD-006 received from Blessing Obi', time: '2 min ago', color: 'var(--info)' },
  { icon: '✅', text: 'Order #ORD-001 marked as Delivered', time: '18 min ago', color: 'var(--success)' },
  { icon: '📦', text: '"Lace Embroidery Set" uploaded to Products', time: '1 hr ago', color: 'var(--primary)' },
  { icon: '⭐', text: 'New 5-star review on "Royal Gold Silk"', time: '3 hr ago', color: 'var(--warning)' },
  { icon: '💳', text: 'Payment of ₦120,000 confirmed for #ORD-003', time: '5 hr ago', color: 'var(--success)' },
];

const statusStyle: Record<string, string> = {
  Delivered:  'badge-success',
  Processing: 'badge-info',
  Shipped:    'badge-gold',
  Pending:    'badge-warning',
  Cancelled:  'badge-danger',
};

export default function AdminDashboard() {
  return (
    <div>
      {/* Page header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard Overview</h1>
          <p className="page-subtitle">Welcome back, Admin · Today is Sunday, 26 April 2026</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Link href="/products/new" className="btn btn-primary">+ Add Product</Link>
          <Link href="/orders" className="btn btn-secondary">View All Orders</Link>
        </div>
      </div>

      {/* Stat cards */}
      <div className="stats-grid section-gap">
        {stats.map((s, i) => (
          <div
            key={i}
            className="stat-card"
            style={{ ['--stat-color' as any]: s.color, ['--stat-icon-bg' as any]: s.iconBg }}
          >
            <div className="stat-top">
              <span className="stat-label">{s.label}</span>
              <div className="stat-icon">{s.icon}</div>
            </div>
            <div className="stat-value">{s.value}</div>
            <div className={`stat-change ${s.dir}`}>
              {s.dir === 'up' ? '▲' : '▼'} {s.change} <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>vs last month</span>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue bar chart (CSS-only) */}
      <div className="section-gap two-col">
        <div className="card">
          <div className="flex-between" style={{ marginBottom: '1.25rem' }}>
            <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>Revenue (Last 7 Days)</h3>
            <span className="badge badge-gold">This Week</span>
          </div>
          <RevenueChart />
        </div>

        {/* Activity feed */}
        <div className="card">
          <div className="flex-between" style={{ marginBottom: '1.25rem' }}>
            <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>Recent Activity</h3>
            <span className="text-muted text-sm">Live</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {activity.map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <div style={{
                  width: 34, height: 34, borderRadius: '50%',
                  background: `${a.color}18`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.9rem', flexShrink: 0,
                }}>{a.icon}</div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-main)', lineHeight: 1.4 }}>{a.text}</p>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 3 }}>{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent orders + top products */}
      <div className="two-col section-gap" style={{ gridTemplateColumns: '1.6fr 1fr' }}>
        {/* Recent orders table */}
        <div className="card">
          <div className="flex-between" style={{ marginBottom: '1.25rem' }}>
            <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>Recent Orders</h3>
            <Link href="/orders" className="btn btn-secondary btn-sm">View All</Link>
          </div>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o) => (
                  <tr key={o.id}>
                    <td><span style={{ fontWeight: 600, color: 'var(--primary)' }}>{o.id}</span></td>
                    <td>{o.customer}</td>
                    <td style={{ fontWeight: 600 }}>{o.amount}</td>
                    <td><span className={`badge ${statusStyle[o.status] ?? 'badge-muted'}`}>{o.status}</span></td>
                    <td className="text-muted">{o.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top products */}
        <div className="card">
          <div className="flex-between" style={{ marginBottom: '1.25rem' }}>
            <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>Top Products</h3>
            <Link href="/products" className="btn btn-secondary btn-sm">All Products</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {topProducts.map((p, i) => (
              <div key={i}>
                <div className="flex-between" style={{ marginBottom: '0.35rem' }}>
                  <div>
                    <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{p.name}</p>
                    <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{p.cat} · {p.sales} sold · {p.revenue}</p>
                  </div>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary)' }}>
                    #{i + 1}
                  </span>
                </div>
                <div style={{ height: 6, background: 'var(--border)', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%',
                    width: `${Math.round((p.sales / topProducts[0].sales) * 100)}%`,
                    background: i === 0 ? 'var(--primary)' : 'var(--info)',
                    borderRadius: 99,
                    transition: 'width 0.6s ease',
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* CSS-only bar chart */
const bars = [
  { day: 'Mon', pct: 52, val: '₦148k' },
  { day: 'Tue', pct: 71, val: '₦202k' },
  { day: 'Wed', pct: 45, val: '₦128k' },
  { day: 'Thu', pct: 88, val: '₦250k' },
  { day: 'Fri', pct: 96, val: '₦273k' },
  { day: 'Sat', pct: 78, val: '₦221k' },
  { day: 'Sun', pct: 60, val: '₦170k' },
];

function RevenueChart() {
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.6rem', height: 160, paddingBottom: '1.5rem', position: 'relative' }}>
      {bars.map((b, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem', height: '100%', justifyContent: 'flex-end' }}
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
        >
          {hovered === i && (
            <div style={{
              position: 'absolute', top: 0,
              background: 'var(--text-main)', color: '#fff',
              fontSize: '0.7rem', fontWeight: 700,
              padding: '3px 8px', borderRadius: 6,
              pointerEvents: 'none',
            }}>{b.val}</div>
          )}
          <div style={{
            width: '100%',
            height: `${b.pct}%`,
            background: hovered === i
              ? 'var(--primary)'
              : 'linear-gradient(to top, var(--primary) 0%, rgba(197,160,89,0.4) 100%)',
            borderRadius: '6px 6px 0 0',
            transition: 'all 0.2s ease',
            cursor: 'pointer',
          }} />
          <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: 4 }}>{b.day}</span>
        </div>
      ))}
    </div>
  );
}
