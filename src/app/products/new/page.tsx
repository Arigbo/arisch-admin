'use client';

import React, { useState, useRef, DragEvent, ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';

const categories = ['Materials', 'Fabrics', 'Equipment', 'Accessories'];
const units = ['Per Yard', 'Per Roll', 'Per Piece', 'Per Set', 'Per Bundle'];

// ─── Material type taxonomy ───────────────────────────────
const MATERIAL_TYPES: Record<string, { label: string; sub?: string[] }[]> = {
  Materials: [
    {
      label: 'Cotton',
      sub: ['Plain Cotton', 'Poplin', 'Cotton Twill', 'Oxford Cotton', 'Jersey Cotton', 'Lawn Cotton'],
    },
    {
      label: 'Polyester',
      sub: ['Plain Polyester', 'Polyester Twill', 'Polyester Satin', 'Polyester Chiffon', 'Polyester Crepe'],
    },
    {
      label: 'Pongee',
      sub: ['Silk Pongee', 'Polyester Pongee', 'Micro Pongee'],
    },
    {
      label: 'Brocade',
      sub: ['Mirror Face Brocade', 'Dull Face Brocade', 'Silk Brocade', 'Cotton Brocade', 'Synthetic Brocade', 'Zari Brocade', 'Velvet Brocade'],
    },
    {
      label: 'Lace',
      sub: ['Guipure Lace', 'French Lace', 'Swiss Voile Lace', 'Cord Lace', 'Tulle Lace', 'Net Lace', 'Embellished Lace'],
    },
    {
      label: 'Ankara (Wax Print)',
      sub: ['Standard Wax Print', 'Double Wax Print', 'Hollandais', 'Super Wax'],
    },
    {
      label: 'Aso-Oke',
      sub: ['Aso-Oke Gele', 'Aso-Oke Iro', 'Aso-Oke Buba'],
    },
    {
      label: 'Adire',
      sub: ['Adire Eleko (Batik)', 'Adire Oniko (Tie & Dye)', 'Adire Alabere (Stitch)'],
    },
    { label: 'Net / Tulle', sub: ['Soft Tulle', 'Stiff Tulle', 'Sparkle Tulle', 'Power Net'] },
    { label: 'Other / Custom', sub: [] },
  ],
  Fabrics: [
    { label: 'Silk', sub: ['Charmeuse Silk', 'Dupioni Silk', 'Crepe de Chine', 'Silk Organza', 'Silk Satin'] },
    { label: 'Velvet', sub: ['Stretch Velvet', 'Crushed Velvet', 'Velvet Burnout', 'Velvet Brocade'] },
    { label: 'Satin', sub: ['Duchess Satin', 'Bridal Satin', 'Polyester Satin', 'Stretch Satin'] },
    { label: 'Chiffon', sub: ['Silk Chiffon', 'Polyester Chiffon', 'Printed Chiffon'] },
    { label: 'Organza', sub: ['Silk Organza', 'Polyester Organza', 'Embroidered Organza'] },
    { label: 'Taffeta', sub: ['Silk Taffeta', 'Shot Taffeta', 'Polyester Taffeta'] },
    { label: 'Georgette', sub: ['Silk Georgette', 'Polyester Georgette', 'Printed Georgette'] },
    { label: 'Crepe', sub: ['Crepe de Chine', 'Wool Crepe', 'Polyester Crepe'] },
    { label: 'Denim', sub: ['Light Denim', 'Medium Denim', 'Heavy Denim', 'Stretch Denim'] },
    { label: 'Wool', sub: ['Merino Wool', 'Tweed', 'Flannel', 'Cashmere Blend'] },
    { label: 'Spandex / Lycra', sub: ['4-Way Stretch', '2-Way Stretch'] },
    { label: 'Other / Custom', sub: [] },
  ],
  Equipment: [],
  Accessories: [],
};


export default function NewProductPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: '',
    category: '',
    materialType: '',
    materialSubType: '',
    price: '',
    stock: '',
    unit: '',
    description: '',
    sku: '',
    tags: '',
    featured: false,
  });
  const [saved, setSaved] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const readFiles = (files: FileList | null) => {
    if (!files) return;
    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        setImages((prev) => [...prev, e.target?.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    readFiles(e.dataTransfer.files);
  };

  const removeImage = (idx: number) =>
    setImages((prev) => prev.filter((_, i) => i !== idx));

  const set = (key: string, val: string | boolean) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => router.push('/products'), 1500);
  };

  return (
    <div style={{ maxWidth: 800 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Add New Product</h1>
          <p className="page-subtitle">Fill in the details to list a new product in the catalogue.</p>
        </div>
        <button className="btn btn-secondary" onClick={() => router.back()}>
          ← Back
        </button>
      </div>

      {saved && (
        <div style={{
          background: 'var(--success-light)', border: '1.5px solid var(--success)',
          borderRadius: 'var(--radius-md)', padding: '0.875rem 1.25rem',
          marginBottom: '1.5rem', color: 'var(--success)', fontWeight: 600, fontSize: '0.875rem',
        }}>
          ✅ Product saved successfully! Redirecting…
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Basic Info */}
        <div className="card section-gap">
          <h3 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>Basic Information</h3>
          <div className="form-grid">
            <div className="form-group full">
              <label className="form-label">Product Name *</label>
              <input
                className="form-input"
                placeholder="e.g. Premium Ankara Roll"
                required
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Category *</label>
              <select
                className="form-select"
                required
                value={form.category}
                onChange={(e) => set('category', e.target.value)}
              >
                <option value="">Select category</option>
                {categories.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">SKU / Product Code</label>
              <input
                className="form-input"
                placeholder="e.g. ARN-001"
                value={form.sku}
                onChange={(e) => set('sku', e.target.value)}
              />
            </div>

            {/* Material Type — only shown when category has sub-types */}
            {MATERIAL_TYPES[form.category]?.length > 0 && (
              <>
                <div className="form-group full">
                  <label className="form-label">Material Type *</label>
                  {/* Pill selector */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.25rem' }}>
                    {MATERIAL_TYPES[form.category].map((mt) => (
                      <button
                        key={mt.label}
                        type="button"
                        onClick={() => { set('materialType', mt.label); set('materialSubType', ''); }}
                        style={{
                          padding: '0.4rem 0.9rem',
                          borderRadius: 99,
                          border: form.materialType === mt.label
                            ? '1.5px solid var(--primary)'
                            : '1.5px solid var(--border)',
                          background: form.materialType === mt.label
                            ? 'var(--primary-light)'
                            : 'var(--bg-card)',
                          color: form.materialType === mt.label
                            ? 'var(--primary-hover)'
                            : 'var(--text-muted)',
                          fontWeight: 600,
                          fontSize: '0.8rem',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        {mt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sub-type — shown once a material type is selected and has sub-types */}
                {form.materialType &&
                  MATERIAL_TYPES[form.category].find(m => m.label === form.materialType)?.sub?.length! > 0 && (
                  <div className="form-group full">
                    <label className="form-label">Variant / Sub-type</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.25rem' }}>
                      {MATERIAL_TYPES[form.category]
                        .find(m => m.label === form.materialType)?.sub
                        ?.map((sub) => (
                          <button
                            key={sub}
                            type="button"
                            onClick={() => set('materialSubType', sub)}
                            style={{
                              padding: '0.3rem 0.75rem',
                              borderRadius: 99,
                              border: form.materialSubType === sub
                                ? '1.5px solid var(--info)'
                                : '1.5px solid var(--border)',
                              background: form.materialSubType === sub
                                ? 'var(--info-light)'
                                : 'var(--bg-main)',
                              color: form.materialSubType === sub
                                ? 'var(--info)'
                                : 'var(--text-muted)',
                              fontWeight: 500,
                              fontSize: '0.77rem',
                              cursor: 'pointer',
                              transition: 'all 0.15s ease',
                            }}
                          >
                            {sub}
                          </button>
                        ))
                      }
                    </div>
                    <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                      Optional — select the specific variant or leave blank.
                    </p>
                  </div>
                )}
              </>
            )}
            <div className="form-group full">
              <label className="form-label">Description *</label>
              <textarea
                className="form-textarea"
                placeholder="Describe the product, material quality, dimensions, etc."
                required
                value={form.description}
                onChange={(e) => set('description', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Product Images */}
        <div className="card section-gap">
          <h3 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>📸 Product Images</h3>

          {/* Drop zone */}
          <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            style={{
              border: `2px dashed ${dragging ? 'var(--primary)' : 'var(--border)'}`,
              borderRadius: 'var(--radius-md)',
              padding: '2.5rem 1.5rem',
              textAlign: 'center',
              cursor: 'pointer',
              background: dragging ? 'var(--primary-light)' : 'var(--bg-main)',
              transition: 'all 0.2s ease',
              marginBottom: images.length > 0 ? '1.25rem' : 0,
            }}
          >
            <div style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>🖼️</div>
            <p style={{ fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
              Drag &amp; drop images here, or <span style={{ color: 'var(--primary)', textDecoration: 'underline' }}>browse</span>
            </p>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>PNG, JPG, WEBP · Max 5MB each</p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              style={{ display: 'none' }}
              onChange={(e: ChangeEvent<HTMLInputElement>) => readFiles(e.target.files)}
            />
          </div>

          {/* Preview grid */}
          {images.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: '0.75rem' }}>
              {images.map((src, idx) => (
                <div key={idx} style={{ position: 'relative', aspectRatio: '1', borderRadius: 'var(--radius-sm)', overflow: 'hidden', border: '1.5px solid var(--border)' }}>
                  <img
                    src={src}
                    alt={`Product image ${idx + 1}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  {/* Badge for primary */}
                  {idx === 0 && (
                    <span style={{
                      position: 'absolute', top: 5, left: 5,
                      background: 'var(--primary)', color: '#fff',
                      fontSize: '0.6rem', fontWeight: 700,
                      padding: '2px 6px', borderRadius: 99,
                    }}>MAIN</span>
                  )}
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    style={{
                      position: 'absolute', top: 5, right: 5,
                      width: 22, height: 22, borderRadius: '50%',
                      background: 'rgba(0,0,0,0.6)', color: '#fff',
                      border: 'none', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.7rem', lineHeight: 1,
                    }}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            First image is used as the main display photo. Drag to reorder (coming soon).
          </p>
        </div>

        {/* Pricing */}
        <div className="card section-gap">
          <h3 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>Pricing & Inventory</h3>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Price (₦) *</label>
              <input
                className="form-input"
                type="number"
                placeholder="0.00"
                required
                min={0}
                value={form.price}
                onChange={(e) => set('price', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Unit</label>
              <select
                className="form-select"
                value={form.unit}
                onChange={(e) => set('unit', e.target.value)}
              >
                <option value="">Select unit</option>
                {units.map((u) => <option key={u}>{u}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Stock Quantity *</label>
              <input
                className="form-input"
                type="number"
                placeholder="0"
                required
                min={0}
                value={form.stock}
                onChange={(e) => set('stock', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Tags (comma separated)</label>
              <input
                className="form-input"
                placeholder="e.g. ankara, fabric, traditional"
                value={form.tags}
                onChange={(e) => set('tags', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Options */}
        <div className="card section-gap">
          <h3 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>Options</h3>
          <label style={{
            display: 'flex', alignItems: 'center', gap: '0.75rem',
            cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500,
          }}>
            <input
              type="checkbox"
              style={{ width: 18, height: 18, accentColor: 'var(--primary)' }}
              checked={form.featured}
              onChange={(e) => set('featured', e.target.checked)}
            />
            Feature this product on the homepage
          </label>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-secondary" onClick={() => router.back()}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            💾 Save Product
          </button>
        </div>
      </form>
    </div>
  );
}
