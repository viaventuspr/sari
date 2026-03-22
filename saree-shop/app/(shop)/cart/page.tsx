'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

interface CartItem {
  id: number
  name: string
  nameSi: string
  price: number
  image: string
  qty: number
  colorIndex: number
}

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [lang, setLang] = useState<'en' | 'si'>('si')

  useEffect(() => {
    const stored = localStorage.getItem('cart')
    if (stored) setCart(JSON.parse(stored))
  }, [])

  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart)
    localStorage.setItem('cart', JSON.stringify(newCart))
  }

  const updateQty = (id: number, colorIndex: number, delta: number) => {
    const updated = cart.map(item =>
      item.id === id && item.colorIndex === colorIndex
        ? { ...item, qty: Math.max(0, item.qty + delta) }
        : item
    ).filter(item => item.qty > 0)
    saveCart(updated)
  }

  const remove = (id: number, colorIndex: number) => saveCart(cart.filter(i => !(i.id === id && i.colorIndex === colorIndex)))

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0)
  const delivery = total >= 5000 ? 0 : 350

  const orderWhatsApp = () => {
    const items = cart.map(i => `• ${i.name} x${i.qty} — Rs.${(i.price * i.qty).toLocaleString()}`).join('\n')
    const msg = `🌸 *Cart Order — Silk & Grace*\n\n${items}\n\n*Subtotal: Rs.${total.toLocaleString()}*\n*Delivery: Rs.${delivery}*\n*Total: Rs.${(total + delivery).toLocaleString()}*\n\nPlease confirm and share delivery details.`
    window.open(`https://wa.me/94771234567?text=${encodeURIComponent(msg)}`, '_blank')
  }

  if (cart.length === 0) return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', background: '#fff9f5' }}>
      <div style={{ fontSize: 72, marginBottom: 20 }}>🛒</div>
      <h2 style={{ fontSize: 24, color: '#2d1b1b', margin: '0 0 8px' }}>{lang === 'si' ? 'Cart හිස්' : 'Your cart is empty'}</h2>
      <p style={{ color: '#888', marginBottom: 32 }}>{lang === 'si' ? 'Products add කරන්න.' : 'Add some beautiful sarees!'}</p>
      <Link href="/products" style={{ background: '#8B2252', color: '#fff', padding: '14px 36px', borderRadius: 24, textDecoration: 'none', fontWeight: 700 }}>
        {lang === 'si' ? 'Shopping Start' : 'Start Shopping'}
      </Link>
    </div>
  )

  return (
    <div style={{ fontFamily: 'sans-serif', background: '#fff', minHeight: '100vh' }}>
      <div style={{ padding: '24px 5vw', borderBottom: '1px solid #f0e8e0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#2d1b1b', margin: 0 }}>
          🛒 {lang === 'si' ? 'Shopping Cart' : 'Shopping Cart'} ({cart.length})
        </h1>
        <button onClick={() => setLang(l => l === 'en' ? 'si' : 'en')} style={{ background: '#fde8f0', border: 'none', borderRadius: 16, padding: '6px 14px', fontSize: 12, cursor: 'pointer', color: '#8B2252', fontWeight: 700 }}>
          {lang === 'si' ? 'EN' : 'සිං'}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 32, padding: '32px 5vw', alignItems: 'start' }}>
        {/* Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {cart.map(item => (
            <div key={`${item.id}-${item.colorIndex}`} style={{ display: 'flex', gap: 20, padding: 20, border: '1px solid #f0e8e0', borderRadius: 16, background: '#fff' }}>
              <img src={item.image} alt={item.name} style={{ width: 100, height: 130, objectFit: 'cover', borderRadius: 10 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#2d1b1b', marginBottom: 4 }}>
                  {lang === 'si' ? item.nameSi : item.name}
                </div>
                <div style={{ fontSize: 18, fontWeight: 800, color: '#8B2252', margin: '8px 0' }}>
                  Rs. {item.price.toLocaleString()}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                  <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid #f0e8e0', borderRadius: 10, overflow: 'hidden' }}>
                    <button onClick={() => updateQty(item.id, item.colorIndex, -1)} style={{ width: 36, height: 36, border: 'none', background: '#fdf7f4', cursor: 'pointer', fontSize: 18, color: '#8B2252', fontWeight: 700 }}>−</button>
                    <span style={{ width: 36, textAlign: 'center', fontWeight: 700 }}>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.colorIndex, 1)} style={{ width: 36, height: 36, border: 'none', background: '#fdf7f4', cursor: 'pointer', fontSize: 18, color: '#8B2252', fontWeight: 700 }}>+</button>
                  </div>
                  <span style={{ fontWeight: 700, color: '#2d1b1b' }}>= Rs. {(item.price * item.qty).toLocaleString()}</span>
                  <button onClick={() => remove(item.id, item.colorIndex)} style={{ background: 'none', border: 'none', color: '#e74c3c', cursor: 'pointer', fontSize: 18, marginLeft: 'auto' }}>🗑️</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div style={{ background: '#fdf7f4', borderRadius: 20, padding: 28, border: '1px solid #f0e8e0', position: 'sticky', top: 24 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#2d1b1b', margin: '0 0 20px' }}>
            {lang === 'si' ? 'Order Summary' : 'Order Summary'}
          </h2>
          {[
            { label: lang === 'si' ? 'Subtotal' : 'Subtotal', value: `Rs. ${total.toLocaleString()}` },
            { label: lang === 'si' ? 'Delivery' : 'Delivery', value: delivery === 0 ? '🎉 Free!' : `Rs. ${delivery}` },
          ].map(row => (
            <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 15 }}>
              <span style={{ color: '#666' }}>{row.label}</span>
              <span style={{ fontWeight: 600, color: delivery === 0 && row.label.includes('Delivery') ? '#27ae60' : '#2d1b1b' }}>{row.value}</span>
            </div>
          ))}
          {delivery > 0 && (
            <div style={{ background: '#fde8f0', borderRadius: 8, padding: '8px 12px', fontSize: 12, color: '#8B2252', marginBottom: 16 }}>
              💡 Rs. {(5000 - total).toLocaleString()} ක් වැඩිකරලා free delivery ගන්න!
            </div>
          )}
          <div style={{ borderTop: '1.5px solid #f0e8e0', paddingTop: 16, marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, fontWeight: 800 }}>
              <span style={{ color: '#2d1b1b' }}>Total</span>
              <span style={{ color: '#8B2252' }}>Rs. {(total + delivery).toLocaleString()}</span>
            </div>
          </div>
          <button onClick={orderWhatsApp} style={{ width: '100%', padding: 16, background: '#25D366', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 700, cursor: 'pointer', marginBottom: 10 }}>
            📱 WhatsApp Order
          </button>
          <Link href="/checkout" style={{ display: 'block', width: '100%', padding: 14, background: '#8B2252', color: '#fff', border: 'none', borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: 'pointer', textAlign: 'center', textDecoration: 'none' }}>
            🛒 {lang === 'si' ? 'Checkout' : 'Checkout'}
          </Link>
        </div>
      </div>
    </div>
  )
}
