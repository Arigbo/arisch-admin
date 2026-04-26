'use client';

import React, { useState } from 'react';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const revenueData = [320, 480, 410, 560, 620, 720, 580, 810, 950, 880, 1020, 1140];
const ordersData  = [28,  36,  31,  42,  48,  55,  44,  62,  73,  68,   79,   88];
const maxRevenue = Math.max(...revenueData);

const topCategories = [
  { name: 'Fabrics',    pct: 42, color: 'var(--primary)' },
  { name: 'Materials',  pct: 33, color: 'var(--info)' },
  { name: 'Equipment',  pct: 25, color: 'var(--success)' },
];

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState<'revenue' | 'orders'>('revenue');

  const data = activeTab === 'revenue' ? revenueData : ordersData;
  const maxVal = Math.max(...data);

  const totalRevenue = revenueData.reduce((a, b) => a + b, 0);
  const totalOrders  = ordersData.reduce((a, b) => a + b, 0);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics</h1>
          <p className="page-subtitle">Full-year performance overview · 2026</p>
        </div>
        <button className="btn btn-secondary">⬇ Download Report</button>
      </div>

      {/* KPI cards */}
      <div className="stats-grid section-gap">
        {[
          { label: 'Total Revenue (YTD)',  value: `₦${(totalRevenue * 1000).toLocaleString()}`, icon: '💰', color: 'var(--primary)' },
          { label: 'Total Orders (YTD)',   value: totalOrders,   icon: '🛒', color: 'var(--info)' },
          { label: 'Avg Monthly Revenue',  value: `₦${Math.round(totalRevenue / 12 * 1000).toLocaleString()}`, icon: '📈', color: 'var(--success)' },
          { label: 'Conversion Rate',      value: '3.8%',        icon: '🎯', color: 'var(--warning)' },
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

      {/* Chart */}
      <div className="card section-gap">
        <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontWeight: 700 }}>Monthly Trend</h3>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {(['revenue', 'orders'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '0.35rem 1rem',
                  borderRadius: 99,
                  border: activeTab === tab ? '1.5px solid var(--primary)' : '1.5px solid var(--border)',
                  background: activeTab === tab ? 'var(--primary-light)' : 'transparent',
                  color: activeTab === tab ? 'var(--primary-hover)' : 'var(--text-muted)',
                  fontWeight: 600, fontSize: '0.78rem', cursor: 'pointer',
                  textTransform: 'capitalize',
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.65rem', height: 200 }}>
          {data.map((val, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: '0.35rem' }}>
              <div
                title={activeTab === 'revenue' ? `₦${val}k` : `${val} orders`}
                style={{
                  width: '100%',
                  height: `${(val / maxVal) * 100}%`,
                  background: `linear-gradient(to top, var(--primary), rgba(197,160,89,0.4))`,
                  borderRadius: '6px 6px 0 0',
                  transition: 'height 0.4s ease',
                  cursor: 'pointer',
                }}
              />
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{months[i]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="two-col section-gap">
        {/* Category breakdown */}
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>Revenue by Category</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {topCategories.map((cat, i) => (
              <div key={i}>
                <div className="flex-between" style={{ marginBottom: '0.35rem' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{cat.name}</span>
                  <span style={{ fontWeight: 700, color: cat.color, fontSize: '0.875rem' }}>{cat.pct}%</span>
                </div>
                <div style={{ height: 8, background: 'var(--border)', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', width: `${cat.pct}%`,
                    background: cat.color, borderRadius: 99,
                    transition: 'width 0.6s ease',
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick insights */}
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>Quick Insights</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            {[
              { icon: '📈', text: 'December is the best month with ₦1,140k revenue.' },
              { icon: '🏆', text: '"Royal Gold Silk" drives the most revenue per unit.' },
              { icon: '📦', text: 'Equipment category growing 22% MoM in Q4.' },
              { icon: '👥', text: '68% of customers make repeat purchases within 60 days.' },
              { icon: '🚀', text: 'Average order value increased by 14% this year.' },
            ].map((ins, i) => (
              <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '1.1rem' }}>{ins.icon}</span>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-main)', lineHeight: 1.5 }}>{ins.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
