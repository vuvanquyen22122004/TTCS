import { useState } from 'react'
import { Package, Clock, CheckCircle, XCircle, ChevronDown, ChevronUp } from 'lucide-react'
import { formatPrice } from '../data/foods'
import { products } from '../data/foods'
import './Orders.css'

// Mock order data
const mockOrders = [
  {
    _id: 'ORD001',
    createdAt: '2025-03-20T10:30:00Z',
    status: 'delivered',
    items: [
      { product: products[0], quantity: 2 },
      { product: products[2], quantity: 1 },
    ],
    total: 185000,
    address: '123 Đường ABC, Q.1, TP.HCM',
    note: 'Ít cay hơn',
  },
  {
    _id: 'ORD002',
    createdAt: '2025-03-22T14:00:00Z',
    status: 'processing',
    items: [
      { product: products[1], quantity: 1 },
      { product: products[4], quantity: 2 },
    ],
    total: 140000,
    address: '456 Đường XYZ, Q.3, TP.HCM',
    note: '',
  },
  {
    _id: 'ORD003',
    createdAt: '2025-03-24T09:15:00Z',
    status: 'cancelled',
    items: [
      { product: products[3], quantity: 3 },
    ],
    total: 90000,
    address: '789 Đường DEF, Q.7, TP.HCM',
    note: '',
  },
]

const statusConfig = {
  pending:    { label: 'Chờ xác nhận', color: '#f39c12', bg: 'rgba(243,156,18,0.1)', icon: <Clock size={16} /> },
  processing: { label: 'Đang xử lý',   color: '#3498db', bg: 'rgba(52,152,219,0.1)', icon: <Package size={16} /> },
  shipping:   { label: 'Đang giao',    color: '#9b59b6', bg: 'rgba(155,89,182,0.1)', icon: <Package size={16} /> },
  delivered:  { label: 'Đã giao',      color: '#27ae60', bg: 'rgba(39,174,96,0.1)',  icon: <CheckCircle size={16} /> },
  cancelled:  { label: 'Đã hủy',       color: '#e74c3c', bg: 'rgba(231,76,60,0.1)',  icon: <XCircle size={16} /> },
}

function OrderCard({ order }) {
  const [open, setOpen] = useState(false)
  const st = statusConfig[order.status] || statusConfig.pending

  return (
    <div className="order-card">
      <div className="order-summary" onClick={() => setOpen(!open)}>
        <div className="order-id">
          <Package size={20} />
          <div>
            <span className="order-num">#{order._id}</span>
            <span className="order-date">
              {new Date(order.createdAt).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>

        <div className="order-meta">
          <span className="status-badge" style={{ color: st.color, background: st.bg }}>
            {st.icon} {st.label}
          </span>
          <span className="order-total">{formatPrice(order.total)}</span>
          {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </div>

      {open && (
        <div className="order-detail">
          <div className="order-items-list">
            {order.items.map((item, i) => (
              <div key={i} className="order-item-row">
                <img src={item.product.image} alt={item.product.name} />
                <div>
                  <p className="item-name">{item.product.name}</p>
                  <p className="item-qty">x{item.quantity}</p>
                </div>
                <span className="item-price">{formatPrice(item.product.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="order-info">
            <div className="info-row"><span>Địa chỉ giao hàng:</span><span>{order.address}</span></div>
            {order.note && <div className="info-row"><span>Ghi chú:</span><span>{order.note}</span></div>}
            <div className="info-row total-row"><span>Tổng cộng:</span><span>{formatPrice(order.total)}</span></div>
          </div>

          {order.status === 'processing' && (
            <button className="cancel-btn">Hủy đơn hàng</button>
          )}
        </div>
      )}
    </div>
  )
}

export default function Orders() {
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? mockOrders : mockOrders.filter(o => o.status === filter)

  return (
    <div className="orders-page page-enter">
      <div className="orders-header">
        <div className="container">
          <h1>Lịch sử đặt hàng</h1>
          <p>Theo dõi và quản lý các đơn hàng của bạn</p>
        </div>
      </div>

      <div className="orders-body container">
        {/* Filter tabs */}
        <div className="order-tabs">
          {['all', 'processing', 'shipping', 'delivered', 'cancelled'].map(tab => (
            <button
              key={tab}
              className={`order-tab ${filter === tab ? 'active' : ''}`}
              onClick={() => setFilter(tab)}
            >
              {tab === 'all' ? 'Tất cả' : statusConfig[tab]?.label}
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div className="orders-list">
            {filtered.map(o => <OrderCard key={o._id} order={o} />)}
          </div>
        ) : (
          <div className="empty-state">
            <Package size={64} />
            <h3>Chưa có đơn hàng nào</h3>
            <p>Bạn chưa có đơn hàng trong danh mục này</p>
          </div>
        )}
      </div>
    </div>
  )
}
