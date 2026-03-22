'use client'
import { useState } from 'react'
import Link from 'next/link'

const PRODUCTS = [
  { id: 1, name: 'Kanchi Silk Saree', nameSi: 'කාංචි සේද සාරිය', price: 18500, originalPrice: 22000, image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80', category: 'silk', color: 'red', fabric: 'Silk', rating: 4.8, reviews: 124, badge: 'Bestseller' },
  { id: 2, name: 'Banarasi Gold Saree', nameSi: 'බෙනාරස් රන් සාරිය', price: 24000, originalPrice: null, image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80', category: 'bridal', color: 'gold', fabric: 'Silk', rating: 4.9, reviews: 89, badge: 'New' },
  { id: 3, name: 'Pure Georgette', nameSi: 'ජෝජෙට් සාරිය', price: 12000, originalPrice: 15000, image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&q=80', category: 'party', color: 'blue', fabric: 'Georgette', rating: 4.6, reviews: 56, badge: 'Sale' },
  { id: 4, name: 'Cotton Handloom', nameSi: 'කොතල හෑන්ඩ්ලූම් සාරිය', price: 7500, originalPrice: null, image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80', category: 'cotton', color: 'green', fabric: 'Cotton', rating: 4.5, reviews: 210, badge: null },
  { id: 5, name: 'Designer Chiffon', nameSi: 'ඩිසයිනර් ෂිෆොන් සාරිය', price: 16000, originalPrice: 19000, image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80', category: 'party', color: 'pink', fabric: 'Chiffon', rating: 4.7, reviews: 77, badge: 'Sale' },
  { id: 6, name: 'Bridal Lehenga Saree', nameSi: 'මනාල ලෙහෙං සාරිය', price: 35000, originalPrice: null, image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&q=80', category: 'bridal', color: 'red', fabric: 'Silk', rating: 5.0, reviews: 32, badge: 'Premium' },
]

const CATEGORIES = [
  { id: 'all', label: 'All', labelSi: 'සියල්ල' },
  { id: 'silk', label: 'Silk', labelSi: 'සේද' },
  { id: 'cotton', label: 'Cotton', labelSi: 'කොතල' },
  { id: 'bridal', label: 'Bridal', labelSi: 'මනාල' },
  { id: 'party', label: 'Party Wear', labelSi: 'සාදය' },
]

const COLORS = ['red', 'gold', 'blue', 'green', 'pink', 'purple']

export default function ProductsPage() {
  const [lang, setLang] = useState<'en' | 'si'>('si')
  const [category, setCategory] = useState('all')
  const [maxPrice, setMaxPrice] = useState(40000)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [wishlist, setWishlist] = useState<number[]>([])
  const [sort, setSort] = useState('popular')

  const filtered = PRODUCTS
    .filter(p => category === 'all' || p.category === category)
    .filter(p => p.price <= maxPrice)
    .filter(p => !selectedColor || p.color === selectedColor)
    .sort((a, b) => sort === 'price-asc' ? a.price - b.price : sort === 'price-desc' ? b.price - a.price : b.rating - a.rating)

  const toggleWishlist = (id: number) => setWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id])

  const orderWhatsApp = (product: typeof PRODUCTS[0]) => {
    const msg = `Order: ${product.name} — Rs.${product.price.toLocaleString()}`
    window.open(`https://wa.me/94771234567?text=${encodeURIComponent(msg)}`, '_blank')
  }

  return (
    <div style={{ fontFamily: 'sans-serif', background: '#fff', minHeight: '100vh' }}>
      {/* Top bar */}
      <div style={{ background: '#2d1b1b', color: '#f4b8cc', textAlign: 'center', padding: '10px', fontSize: 13, fontWeight: 600 }}>
        🚚 Free delivery over Rs. 5,000 | WhatsApp: 077-123-4567
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', minHeight: '100vh' }}>
        {/* Sidebar Filters */}
        <aside style={{ background: '#fdf7f4', padding: '32px 24px', borderRight: '1px solid #f0e8e0' }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#2d1b1b', marginBottom: 24 }}>
            {lang === 'si' ? 'Filter කරන්න' : 'Filter'}
          </div>

          {/* Category */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#8B2252', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 }}>Category</div>
            {CATEGORIES.map(c => (
              <label key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, cursor: 'pointer' }}>
                <input type="radio" name="cat" checked={category === c.id} onChange={() => setCategory(c.id)} style={{ accentColor: '#8B2252' }} />
                <span style={{ color: category === c.id ? '#8B2252' : '#333', fontWeight: category === c.id ? 600 : 400 }}>
                  {lang === 'si' ? c.labelSi : c.label}
                </span>
              </label>
            ))}
          </div>

          {/* Price Range */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#8B2252', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 }}>
              {lang === 'si' ? 'මිල (Rs.)' : 'Price (Rs.)'}
            </div>
            <input type="range" min={5000} max={40000} step={500} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#8B2252' }} />
            <div style={{ fontSize: 13, color: '#666', marginTop: 4 }}>Rs. 5,000 — Rs. {maxPrice.toLocaleString()}</div>
          </div>

          {/* Color */}
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#8B2252', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 }}>Color</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {COLORS.map(c => {
                const hex: Record<string, string> = { red: '#c0392b', gold: '#d4a017', blue: '#2980b9', green: '#27ae60', pink: '#e91e8c', purple: '#8e44ad' }
                return (
                  <div key={c} onClick={() => setSelectedColor(selectedColor === c ? null : c)}
                    style={{ width: 30, height: 30, borderRadius: '50%', background: hex[c], cursor: 'pointer', border: selectedColor === c ? '3px solid #8B2252' : '2px solid transparent', outline: selectedColor === c ? '2px solid #8B2252' : 'none', outlineOffset: 2 }} />
                )
              })}
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <main style={{ padding: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <div>
              <h1 style={{ fontSize: 24, fontWeight: 700, color: '#2d1b1b', margin: 0 }}>
                {lang === 'si' ? 'සාරි Collection' : 'Saree Collection'}
              </h1>
              <div style={{ color: '#888', fontSize: 14, marginTop: 4 }}>{filtered.length} {lang === 'si' ? 'items' : 'products'}</div>
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <select value={sort} onChange={e => setSort(e.target.value)} style={{ border: '1.5px solid #f0e8e0', borderRadius: 8, padding: '8px 14px', fontSize: 13, color: '#2d1b1b', background: '#fff', cursor: 'pointer' }}>
                <option value="popular">Most Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <button onClick={() => setLang(l => l === 'en' ? 'si' : 'en')} style={{ background: '#fde8f0', border: 'none', borderRadius: 16, padding: '8px 16px', fontSize: 12, cursor: 'pointer', color: '#8B2252', fontWeight: 700 }}>
                {lang === 'si' ? 'EN' : 'සිං'}
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {filtered.map(product => (
              <div key={product.id} style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid #f0e8e0', background: '#fff', transition: 'box-shadow 0.2s' }}>
                <div style={{ position: 'relative' }}>
                  <Link href={`/products/${product.id}`}>
                    <img src={product.image} alt={product.name} style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', display: 'block' }} />
                  </Link>
                  {product.badge && (
                    <span style={{ position: 'absolute', top: 12, left: 12, background: product.badge === 'Sale' ? '#e74c3c' : product.badge === 'New' ? '#27ae60' : product.badge === 'Premium' ? '#8B2252' : '#f39c12', color: '#fff', padding: '4px 10px', borderRadius: 12, fontSize: 11, fontWeight: 700 }}>
                      {product.badge}
                    </span>
                  )}
                  <button onClick={() => toggleWishlist(product.id)} style={{ position: 'absolute', top: 12, right: 12, background: '#fff', border: 'none', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                    {wishlist.includes(product.id) ? '❤️' : '🤍'}
                  </button>
                </div>
                <div style={{ padding: '16px' }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: '#2d1b1b', marginBottom: 4 }}>
                    {lang === 'si' ? product.nameSi : product.name}
                  </div>
                  <div style={{ fontSize: 12, color: '#888', marginBottom: 8 }}>{product.fabric}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                    <span style={{ fontSize: 16, fontWeight: 700, color: '#8B2252' }}>Rs. {product.price.toLocaleString()}</span>
                    {product.originalPrice && <span style={{ fontSize: 13, color: '#aaa', textDecoration: 'line-through' }}>Rs. {product.originalPrice.toLocaleString()}</span>}
                  </div>
                  <div style={{ fontSize: 12, color: '#888', marginBottom: 12 }}>
                    ⭐ {product.rating} ({product.reviews} reviews)
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button onClick={() => orderWhatsApp(product)} style={{ flex: 1, background: '#25D366', color: '#fff', border: 'none', borderRadius: 10, padding: '10px 8px', fontSize: 13, cursor: 'pointer', fontWeight: 600 }}>
                      📱 WhatsApp Order
                    </button>
                    <Link href={`/products/${product.id}`} style={{ flex: 1, background: '#8B2252', color: '#fff', border: 'none', borderRadius: 10, padding: '10px 8px', fontSize: 13, cursor: 'pointer', fontWeight: 600, textDecoration: 'none', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {lang === 'si' ? 'View' : 'View'}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
