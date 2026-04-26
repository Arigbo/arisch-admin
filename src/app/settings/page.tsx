'use client';

import React, { useState } from 'react';

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [store, setStore] = useState({
    name: 'Arisch',
    email: 'admin@arisch.ng',
    phone: '+234 800 000 0000',
    address: 'Lagos, Nigeria',
    currency: 'NGN',
    timezone: 'Africa/Lagos',
  });
  const [notifications, setNotifications] = useState({
    newOrder: true,
    lowStock: true,
    paymentReceived: true,
    customerReview: false,
  });
  const [password, setPassword] = useState({ current: '', newPass: '', confirm: '' });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div style={{ maxWidth: 760 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Manage your store preferences and account settings.</p>
        </div>
      </div>

      {saved && (
        <div style={{
          background: 'var(--success-light)', border: '1.5px solid var(--success)',
          borderRadius: 'var(--radius-md)', padding: '0.875rem 1.25rem',
          marginBottom: '1.5rem', color: 'var(--success)', fontWeight: 600, fontSize: '0.875rem',
        }}>
          ✅ Settings saved successfully!
        </div>
      )}

      {/* Store Info */}
      <div className="card section-gap">
        <h3 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>🏪 Store Information</h3>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Store Name</label>
            <input className="form-input" value={store.name}
              onChange={(e) => setStore({ ...store, name: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Support Email</label>
            <input className="form-input" type="email" value={store.email}
              onChange={(e) => setStore({ ...store, email: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input className="form-input" value={store.phone}
              onChange={(e) => setStore({ ...store, phone: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Business Address</label>
            <input className="form-input" value={store.address}
              onChange={(e) => setStore({ ...store, address: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Currency</label>
            <select className="form-select" value={store.currency}
              onChange={(e) => setStore({ ...store, currency: e.target.value })}>
              <option value="NGN">Nigerian Naira (₦)</option>
              <option value="USD">US Dollar ($)</option>
              <option value="GBP">British Pound (£)</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Timezone</label>
            <select className="form-select" value={store.timezone}
              onChange={(e) => setStore({ ...store, timezone: e.target.value })}>
              <option value="Africa/Lagos">Africa/Lagos (WAT, UTC+1)</option>
              <option value="UTC">UTC</option>
              <option value="Europe/London">Europe/London (GMT)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="card section-gap">
        <h3 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>🔔 Notification Preferences</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[
            { key: 'newOrder',         label: 'New Order Received',    desc: 'Get notified when a customer places a new order.' },
            { key: 'lowStock',         label: 'Low Stock Alert',       desc: 'Alert when product stock falls below 15 units.' },
            { key: 'paymentReceived',  label: 'Payment Confirmed',     desc: 'Get notified when a payment is verified.' },
            { key: 'customerReview',   label: 'New Customer Review',   desc: 'Get notified when a product receives a review.' },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex-between" style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
              <div>
                <p style={{ fontWeight: 600, fontSize: '0.875rem' }}>{label}</p>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 2 }}>{desc}</p>
              </div>
              <label style={{ position: 'relative', display: 'inline-block', width: 44, height: 24, flexShrink: 0 }}>
                <input
                  type="checkbox"
                  style={{ opacity: 0, width: 0, height: 0 }}
                  checked={notifications[key as keyof typeof notifications]}
                  onChange={(e) => setNotifications({ ...notifications, [key]: e.target.checked })}
                />
                <span style={{
                  position: 'absolute', inset: 0, borderRadius: 99, cursor: 'pointer',
                  background: notifications[key as keyof typeof notifications] ? 'var(--primary)' : '#E5E7EB',
                  transition: '0.3s',
                  display: 'flex', alignItems: 'center',
                  paddingLeft: notifications[key as keyof typeof notifications] ? 22 : 2,
                }}>
                  <span style={{
                    width: 20, height: 20, background: '#fff',
                    borderRadius: '50%', transition: '0.3s',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                  }} />
                </span>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Change Password */}
      <div className="card section-gap">
        <h3 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>🔐 Change Password</h3>
        <div className="form-grid">
          <div className="form-group full">
            <label className="form-label">Current Password</label>
            <input className="form-input" type="password" placeholder="••••••••"
              value={password.current}
              onChange={(e) => setPassword({ ...password, current: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">New Password</label>
            <input className="form-input" type="password" placeholder="••••••••"
              value={password.newPass}
              onChange={(e) => setPassword({ ...password, newPass: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Confirm New Password</label>
            <input className="form-input" type="password" placeholder="••••••••"
              value={password.confirm}
              onChange={(e) => setPassword({ ...password, confirm: e.target.value })} />
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="card" style={{ border: '1.5px solid var(--danger)', background: 'var(--danger-light)' }}>
        <h3 style={{ fontWeight: 700, marginBottom: '0.5rem', color: 'var(--danger)' }}>⚠️ Danger Zone</h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
          Irreversible and destructive actions. Proceed with caution.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-danger" onClick={() => alert('Coming soon')}>🧹 Clear All Orders</button>
          <button className="btn btn-danger" onClick={() => alert('Coming soon')}>🗑️ Reset Store Data</button>
        </div>
      </div>

      <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
        <button className="btn btn-secondary">Discard Changes</button>
        <button className="btn btn-primary" onClick={handleSave}>💾 Save Settings</button>
      </div>
    </div>
  );
}
