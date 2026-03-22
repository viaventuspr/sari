'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const STATS = [
  { label: 'Total Orders', labelSi: 'සම්පූර්ණ Orders', value: 142, icon: '📦', color: '#8B2252', bg: '#fde8f0' },
  { label: 'Revenue', labelSi: 'ආදායම', value: 'Rs. 1.2M', icon: '💰', color: '#27ae60', bg: '#e8f8f0' },
  { label: 'Bookings', labelSi: 'Video Calls', value: 18, icon: '📹', color: '#2980b9', bg: '#e8f4fb' },
  { label: 'Pending', labelSi: 'Pending Orders', value: 7, icon: '⏳', color: '#f39c12', bg: '#fef9e8' },
]

const RECENT_ORDERS = [
  { id: 'ORD-001', customer: 'Malini Perera', product: 'Kanchi Silk Saree', amount: 18500, status: 'pending', time: '2 min ago' },
  { id: 'ORD-002', customer: 'Kumari Silva', product: 'Banarasi Gold Saree', amount: 24000, status: 'confirmed', time: '15 min ago' },
  { id: 'ORD-003', customer: 'Sandya Fernando', product: 'Cotton Handloom', amount: 7500, status: 'delivered', time: '1 hr ago' },
  { id: 'ORD-004', customer: 'Priya Jayawardena', product: 'Designer Chiffon', amount: 16000, status: 'confirmed', time: '2 hr ago' },
  { id: 'ORD-005', customer: 'Dilhani Ranasinghe', product: 'Bridal Lehenga', amount: 35000, status: 'pending', time: '3 hr ago' },
]

const BOOKINGS = [
  { name: 'Nimesha Bandara', phone: '071-234-5678', date: '2024-12-20', time: '10:00 AM', notes: 'Bridal saree' },
  { name: 'Chathurika Wijesinghe', phone: '077-345-6789', date: '2024-12-21', time: '2:00 PM', notes: 'Party wear' },
  { name: 'Ishara Dissanayake', phone: '070-456-7890', date: '2024-12-22', time: '11:00 AM', notes: 'Gift for mom' },
]

const statusColor: Record<string, { bg: string; color: string }> = {
  pending: { bg: '#fef9e8', color: '#f39c12' },
  confirmed: { bg: '#e8f8f0', color: '#27ae60' },
  delivered: { bg: '#e8f4fb', color: '#2980b9' },
  cancelled: { bg: '#fde8e8', color: '#e74c3c' },
}

export default function AdminDashboard() {
  const [tab, setTab] = useState<'orders' | 'bookings' | 'products'>('orders')

  const notifyWhatsApp = (order: typeof RECENT_ORDERS[0]) => {
    const msg = `Order #${order.id} update: ${order.status.toUpperCase()}\nCustomer: ${order.customer}\nProduct: ${order.product}`
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank')
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif', background: '#f8f4f2' }}>
      {/* Sidebar */}
      <aside style={{ width: 220, background: '#2d1b1b', padding: '24px 0', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '0 20px 24px', borderBottom: '1px solid #4a2a2a' }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#fff', fontFamily: 'Georgia, serif' }}>🌸 Silk & Grace</div>
          <div style={{ fontSize: 11, color: '#c4a0a8', marginTop: 4, letterSpacing: 1 }}>ADMIN PANEL</div>
        </div>
        {[
          { icon: '📊', label: 'Dashboard', href: '/admin/dashboard', active: true },
          { icon: '📦', label: 'Orders', href: '/admin/orders', active: false },
          { icon: '👗', label: 'Products', href: '/admin/products', active: false },
          { icon: '📹', label: 'Bookings', href: '/admin/bookings', active: false },
          { icon: '👥', label: 'Customers', href: '/admin/customers', active: false },
          { icon: '⚙️', label: 'Settings', href: '/admin/settings', active: false },
        ].map(item => (
          <Link key={item.label} href={item.href} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 20px', color: item.active ? '#fff' : '#c4a0a8', textDecoration: 'none', background: item.active ? 'rgba(139,34,82,0.3)' : 'transparent', borderLeft: item.active ? '3px solid #8B2252' : '3px solid transparent', fontSize: 14, fontWeight: item.active ? 600 : 400 }}>
            <span>{item.icon}</span> {item.label}
          </Link>
        ))}
        <div style={{ flex: 1 }} />
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 20px', color: '#c4a0a8', textDecoration: 'none', fontSize: 14 }}>
          ← View Site
        </Link>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, padding: 32, overflowY: 'auto' }}>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#2d1b1b', margin: 0 }}>Dashboard</h1>
          <p style={{ color: '#888', fontSize: 14, margin: '4px 0 0' }}>ආයුබෝවන්! Today's overview.</p>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
          {STATS.map(s => (
            <div key={s.label} style={{ background: '#fff', borderRadius: 16, padding: '20px', border: '1px solid #f0e8e0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: 13, color: '#888', marginBottom: 6 }}>{s.labelSi}</div>
                  <div style={{ fontSize: 24, fontWeight: 700, color: '#2d1b1b' }}>{s.value}</div>
                </div>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{s.icon}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 0, marginBottom: 20, background: '#fff', borderRadius: 12, padding: 4, border: '1px solid #f0e8e0', width: 'fit-content' }}>
          {(['orders', 'bookings', 'products'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: '8px 20px', borderRadius: 8, border: 'none', background: tab === t ? '#8B2252' : 'transparent', color: tab === t ? '#fff' : '#888', cursor: 'pointer', fontWeight: 600, fontSize: 13, textTransform: 'capitalize' }}>
              {t === 'orders' ? '📦 Orders' : t === 'bookings' ? '📹 Video Bookings' : '👗 Products'}
            </button>
          ))}
        </div>

        {tab === 'orders' && (
          <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #f0e8e0', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#fdf7f4' }}>
                  {['Order ID', 'Customer', 'Product', 'Amount', 'Status', 'Time', 'Action'].map(h => (
                    <th key={h} style={{ padding: '14px 16px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#888', borderBottom: '1px solid #f0e8e0', textTransform: 'uppercase', letterSpacing: 0.5 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {RECENT_ORDERS.map((order, i) => (
                  <tr key={order.id} style={{ borderBottom: i < RECENT_ORDERS.length - 1 ? '1px solid #f7f0eb' : 'none' }}>
                    <td style={{ padding: '14px 16px', fontSize: 13, fontWeight: 700, color: '#8B2252' }}>{order.id}</td>
                    <td style={{ padding: '14px 16px', fontSize: 14, color: '#2d1b1b', fontWeight: 500 }}>{order.customer}</td>
                    <td style={{ padding: '14px 16px', fontSize: 13, color: '#666' }}>{order.product}</td>
                    <td style={{ padding: '14px 16px', fontSize: 14, fontWeight: 700, color: '#2d1b1b' }}>Rs. {order.amount.toLocaleString()}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ background: statusColor[order.status]?.bg, color: statusColor[order.status]?.color, padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>
                        {order.status}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px', fontSize: 12, color: '#aaa' }}>{order.time}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <button onClick={() => notifyWhatsApp(order)} style={{ background: '#25D366', color: '#fff', border: 'none', borderRadius: 8, padding: '6px 12px', fontSize: 12, cursor: 'pointer', fontWeight: 600 }}>
                        📱 WA
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'bookings' && (
          <div style={{ display: 'grid', gap: 12 }}>
            {BOOKINGS.map((b, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: 16, padding: '20px 24px', border: '1px solid #f0e8e0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#fde8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#8B2252', fontSize: 16 }}>
                    {b.name.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: '#2d1b1b', fontSize: 15 }}>{b.name}</div>
                    <div style={{ color: '#888', fontSize: 13 }}>{b.phone} · {b.notes}</div>
                  </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontWeight: 700, color: '#2d1b1b' }}>{b.date}</div>
                  <div style={{ color: '#8B2252', fontSize: 14, fontWeight: 600 }}>{b.time}</div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button style={{ background: '#4285F4', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 16px', fontSize: 13, cursor: 'pointer', fontWeight: 600 }}>📹 Meet Link</button>
                  <button onClick={() => window.open(`https://wa.me/${b.phone.replace(/\D/g,'')}`, '_blank')} style={{ background: '#25D366', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 14px', fontSize: 13, cursor: 'pointer', fontWeight: 600 }}>📱</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'products' && (
          <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f0e8e0', textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>👗</div>
            <p style={{ color: '#888' }}>Products management page — <Link href="/admin/products" style={{ color: '#8B2252' }}>Admin Products →</Link></p>
          </div>
        )}
      </main>
    </div>
  )
}
