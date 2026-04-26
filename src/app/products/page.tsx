'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const products = [
  { id: 1, name: 'Premium Ankara Roll', category: 'Materials', price: 45000, stock: 82, status: 'Active', sales: 82, image: '🧶' },
  { id: 2, name: 'Royal Gold Silk',     category: 'Fabrics',   price: 65000, stock: 44, status: 'Active', sales: 61, image: '🥻' },
  { id: 3, name: 'Professional Tailor Set', category: 'Equipment', price: 120000, stock: 18, status: 'Active', sales: 44, image: '✂️' },
  { id: 4, name: 'Classic Cotton Roll', category: 'Materials', price: 30000, stock: 0,  status: 'Out of Stock', sales: 37, image: '🧵' },
  { id: 5, name: 'Velvet Soft Finish',  category: 'Fabrics',   price: 55000, stock: 26, status: 'Active', sales: 37, image: '🎀' },
  { id: 6, name: 'Precision Cutting Shears', category: 'Equipment', price: 25000, stock: 55, status: 'Active', sales: 29, image: '✂️' },
  { id: 7, name: 'Gold Thread Bundle',  category: 'Materials', price: 18000, stock: 120, status: 'Active', sales: 21, image: '🪡' },
  { id: 8, name: 'Lace Embroidery Set', category: 'Fabrics',   price: 88000, stock: 8,  status: 'Low Stock', sales: 14, image: '🎗️' },
];

const categories = ['All', 'Materials', 'Fabrics', 'Equipment'];
const statuses = ['All', 'Active', 'Low Stock', 'Out of Stock'];

const statusStyle: Record<string, string> = {
  'Active':       'badge-success',
  'Low Stock':    'badge-warning',
  'Out of Stock': 'badge-danger',
};

export default function ProductsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || p.category === category;
    const matchStatus = status === 'All' || p.status === status;
    return matchSearch && matchCat && matchStatus;
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Products</h1>
          <p className="page-subtitle">{products.length} total products in catalogue</p>
        </div>
        <Link href="/products/new" className="btn btn-primary">+ Add New Product</Link>
      </div>

      {/* Filters row */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <div className="search-bar">
          <span style={{ color: 'var(--text-muted)' }}>🔍</span>
          <input
            placeholder="Search products…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="form-select"
          style={{ width: 'auto' }}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select
          className="form-select"
          style={{ width: 'auto' }}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          {statuses.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Sales</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-state">
                      <div className="empty-state-icon">📦</div>
                      <div className="empty-state-title">No products found</div>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div className="product-thumb">{p.image}</div>
                        <span style={{ fontWeight: 600 }}>{p.name}</span>
                      </div>
                    </td>
                    <td><span className="badge badge-muted">{p.category}</span></td>
                    <td style={{ fontWeight: 700 }}>₦{p.price.toLocaleString()}</td>
                    <td>
                      <span style={{
                        fontWeight: 600,
                        color: p.stock === 0 ? 'var(--danger)' : p.stock < 15 ? 'var(--warning)' : 'var(--success)',
                      }}>
                        {p.stock === 0 ? 'Out' : p.stock}
                      </span>
                    </td>
                    <td>{p.sales}</td>
                    <td><span className={`badge ${statusStyle[p.status] ?? 'badge-muted'}`}>{p.status}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <Link href={`/products/${p.id}/edit`} className="btn btn-secondary btn-sm">Edit</Link>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => setConfirmDelete(p.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete confirm modal */}
      {confirmDelete !== null && (
        <div
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
            zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
          onClick={() => setConfirmDelete(null)}
        >
          <div
            style={{
              background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)',
              padding: '2rem', maxWidth: 380, width: '90%',
              boxShadow: 'var(--shadow-lg)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '1rem' }}>🗑️</div>
            <h3 style={{ textAlign: 'center', fontWeight: 800, marginBottom: '0.5rem' }}>Delete Product?</h3>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
              This action cannot be undone. The product will be permanently removed.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setConfirmDelete(null)}>
                Cancel
              </button>
              <button className="btn btn-danger" style={{ flex: 1 }} onClick={() => setConfirmDelete(null)}>
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
