'use client'
import { useState } from 'react'
import Link from 'next/link'

// In production, fetch from /api/products/[id]
const PRODUCT = {
  id: 1,
  name: 'Kanchi Silk Saree',
  nameSi: 'කාංචි සේද සාරිය',
  price: 18500,
  originalPrice: 22000,
  images: [
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80',
    'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800&q=80',
    'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&q=80',
  ],
  fabric: 'Pure Kanchipuram Silk',
  colors: ['#c0392b', '#8B2252', '#2c3e50', '#27ae60'],
  description: 'Authentic Kanchipuram silk saree with intricate zari work. Perfect for weddings and special occasions.',
  descriptionSi: 'සිනිඳු කාංචිපුරම් සේද රෙදි. ගැලවෙන රන් zari work. විවාහ සහ විශේෂ අවස්ථා සඳහා හොඳම.',
  rating: 4.8,
  reviews: 124,
  inStock: true,
  badge: 'Bestseller',
  care: ['Dry clean only', 'Store in cool dry place', 'Do not wring'],
}

export default function ProductDetailPage() {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(0)
  const [qty, setQty] = useState(1)
  const [lang, setLang] = useState<'en' | 'si'>('si')
  const [addedToCart, setAddedToCart] = useState(false)

  const orderWhatsApp = () => {
    const msg = `Hi! I want to order:\n\n*${PRODUCT.name}*\nColor: #${selectedColor + 1}\nQty: ${qty}\nTotal: Rs. ${(PRODUCT.price * qty).toLocaleString()}\n\nPlease confirm availability.`
    window.open(`https://wa.me/94771234567?text=${encodeURIComponent(msg)}`, '_blank')
  }

  const addToCart = () => {
    // Save to localStorage cart
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const existing = cart.find((i: any) => i.id === PRODUCT.id && i.colorIndex === selectedColor)
    if (existing) {
      existing.qty += qty
    } else {
      cart.push({ id: PRODUCT.id, name: PRODUCT.name, nameSi: PRODUCT.nameSi, price: PRODUCT.price, image: PRODUCT.images[0], colorIndex: selectedColor, qty })
    }
    localStorage.setItem('cart', JSON.stringify(cart))
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const discount = PRODUCT.originalPrice ? Math.round((1 - PRODUCT.price / PRODUCT.originalPrice) * 100) : null

  return (
    <div style={{ fontFamily: 'sans-serif', background: '#fff', minHeight: '100vh' }}>
      {/* Breadcrumb */}
      <div style={{ padding: '16px 5vw', borderBottom: '1px solid #f0e8e0', display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, color: '#888' }}>
        <Link href="/" style={{ color: '#888', textDecoration: 'none' }}>Home</Link>
        <span>›</span>
        <Link href="/products" style={{ color: '#888', textDecoration: 'none' }}>Products</Link>
        <span>›</span>
        <span style={{ color: '#2d1b1b' }}>{lang === 'si' ? PRODUCT.nameSi : PRODUCT.name}</span>
        <div style={{ marginLeft: 'auto' }}>
          <button onClick={() => setLang(l => l === 'en' ? 'si' : 'en')} style={{ background: '#fde8f0', border: 'none', borderRadius: 16, padding: '5px 12px', fontSize: 12, cursor: 'pointer', color: '#8B2252', fontWeight: 700 }}>
            {lang === 'si' ? 'EN' : 'සිං'}
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, padding: '40px 5vw', maxWidth: 1200, margin: '0 auto' }}>
        {/* Images */}
        <div>
          <div style={{ borderRadius: 20, overflow: 'hidden', marginBottom: 16, aspectRatio: '3/4', position: 'relative' }}>
            <img src={PRODUCT.images[selectedImage]} alt={PRODUCT.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            {discount && (
              <div style={{ position: 'absolute', top: 16, left: 16, background: '#e74c3c', color: '#fff', padding: '6px 14px', borderRadius: 20, fontSize: 13, fontWeight: 700 }}>
                -{discount}% OFF
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {PRODUCT.images.map((img, i) => (
              <div key={i} onClick={() => setSelectedImage(i)} style={{ flex: 1, aspectRatio: '1', borderRadius: 10, overflow: 'hidden', cursor: 'pointer', border: selectedImage === i ? '2.5px solid #8B2252' : '2.5px solid transparent' }}>
                <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div style={{ paddingTop: 8 }}>
          {PRODUCT.badge && (
            <span style={{ background: '#fde8f0', color: '#8B2252', padding: '5px 14px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>{PRODUCT.badge}</span>
          )}
          <h1 style={{ fontSize: 32, fontWeight: 700, color: '#2d1b1b', margin: '16px 0 8px', fontFamily: 'Georgia, serif' }}>
            {lang === 'si' ? PRODUCT.nameSi : PRODUCT.name}
          </h1>
          <p style={{ color: '#888', fontSize: 14, margin: '0 0 16px' }}>{PRODUCT.fabric}</p>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
            <div style={{ display: 'flex', gap: 2 }}>
              {[1,2,3,4,5].map(i => (
                <span key={i} style={{ color: i <= Math.round(PRODUCT.rating) ? '#f39c12' : '#ddd', fontSize: 16 }}>★</span>
              ))}
            </div>
            <span style={{ fontWeight: 700, color: '#2d1b1b' }}>{PRODUCT.rating}</span>
            <span style={{ color: '#888', fontSize: 13 }}>({PRODUCT.reviews} reviews)</span>
          </div>

          {/* Price */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 28, padding: '16px', background: '#fdf7f4', borderRadius: 12 }}>
            <span style={{ fontSize: 32, fontWeight: 800, color: '#8B2252' }}>Rs. {PRODUCT.price.toLocaleString()}</span>
            {PRODUCT.originalPrice && <span style={{ fontSize: 18, color: '#aaa', textDecoration: 'line-through' }}>Rs. {PRODUCT.originalPrice.toLocaleString()}</span>}
            {discount && <span style={{ background: '#e74c3c', color: '#fff', padding: '3px 10px', borderRadius: 12, fontSize: 13, fontWeight: 700 }}>Save Rs. {(PRODUCT.originalPrice! - PRODUCT.price).toLocaleString()}</span>}
          </div>

          {/* Color */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#2d1b1b', marginBottom: 10 }}>Color</div>
            <div style={{ display: 'flex', gap: 10 }}>
              {PRODUCT.colors.map((c, i) => (
                <div key={i} onClick={() => setSelectedColor(i)} style={{ width: 36, height: 36, borderRadius: '50%', background: c, cursor: 'pointer', border: selectedColor === i ? '3px solid #8B2252' : '3px solid transparent', outline: selectedColor === i ? '2px solid #8B2252' : 'none', outlineOffset: 2, transition: 'all 0.2s' }} />
              ))}
            </div>
          </div>

          {/* Qty */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#2d1b1b', marginBottom: 10 }}>Quantity</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 0, border: '1.5px solid #f0e8e0', borderRadius: 12, width: 'fit-content', overflow: 'hidden' }}>
              <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: 44, height: 44, border: 'none', background: '#fdf7f4', cursor: 'pointer', fontSize: 20, color: '#8B2252', fontWeight: 700 }}>−</button>
              <span style={{ width: 44, textAlign: 'center', fontWeight: 700, fontSize: 16 }}>{qty}</span>
              <button onClick={() => setQty(q => q + 1)} style={{ width: 44, height: 44, border: 'none', background: '#fdf7f4', cursor: 'pointer', fontSize: 20, color: '#8B2252', fontWeight: 700 }}>+</button>
            </div>
          </div>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
            <button onClick={orderWhatsApp} style={{ padding: '16px', background: '#25D366', color: '#fff', border: 'none', borderRadius: 14, fontSize: 16, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              {lang === 'si' ? 'WhatsApp Order කරන්න' : 'Order via WhatsApp'}
            </button>
            <button onClick={addToCart} style={{ padding: '16px', background: addedToCart ? '#27ae60' : '#8B2252', color: '#fff', border: 'none', borderRadius: 14, fontSize: 16, fontWeight: 700, cursor: 'pointer', transition: 'background 0.3s' }}>
              {addedToCart ? '✅ Cart එකට Add කළා!' : (lang === 'si' ? '🛒 Cart එකට Add' : '🛒 Add to Cart')}
            </button>
          </div>

          {/* Delivery info */}
          <div style={{ background: '#f7f0eb', borderRadius: 12, padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { icon: '🚚', text: lang === 'si' ? 'Rs. 5,000 ට වැඩි orders free delivery' : 'Free delivery on orders above Rs. 5,000' },
              { icon: '📦', text: lang === 'si' ? 'Colombo same day · Island-wide 2-3 days' : 'Colombo same day · Island-wide 2-3 days' },
              { icon: '↩️', text: lang === 'si' ? '7 day return policy' : '7-day hassle-free returns' },
            ].map(({ icon, text }) => (
              <div key={text} style={{ display: 'flex', gap: 10, fontSize: 13, color: '#555' }}>
                <span>{icon}</span><span>{text}</span>
              </div>
            ))}
          </div>

          {/* Description */}
          <div style={{ marginTop: 24 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: '#2d1b1b', marginBottom: 8 }}>Description</h3>
            <p style={{ color: '#555', fontSize: 14, lineHeight: 1.8 }}>
              {lang === 'si' ? PRODUCT.descriptionSi : PRODUCT.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
