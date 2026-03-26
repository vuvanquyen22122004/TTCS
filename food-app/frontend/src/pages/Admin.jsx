import { useState } from 'react'
import { BarChart2, Package, ShoppingBag, Users, Tag, TrendingUp, Edit, Trash2, Plus, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { products as initialProducts, categories, formatPrice } from '../data/foods'
import './Admin.css'

const TABS = ['dashboard', 'products', 'orders', 'categories', 'coupons']

const mockOrders = [
  { _id: 'ORD001', customer: 'Nguyễn Văn A', total: 185000, status: 'delivered', date: '20/03/2025' },
  { _id: 'ORD002', customer: 'Trần Thị B', total: 140000, status: 'processing', date: '22/03/2025' },
  { _id: 'ORD003', customer: 'Lê Văn C', total: 90000, status: 'cancelled', date: '24/03/2025' },
  { _id: 'ORD004', customer: 'Phạm Thị D', total: 210000, status: 'shipping', date: '25/03/2025' },
]

const statusColors = {
  pending: '#f39c12', processing: '#3498db',
  shipping: '#9b59b6', delivered: '#27ae60', cancelled: '#e74c3c',
}

const statusLabels = {
  pending: 'Chờ xác nhận', processing: 'Đang xử lý',
  shipping: 'Đang giao', delivered: 'Đã giao', cancelled: 'Đã hủy',
}

export default function Admin() {
  const { user, isAdmin } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState('dashboard')
  const [products, setProducts] = useState(initialProducts)
  const [orders, setOrders] = useState(mockOrders)
  const [showProductModal, setShowProductModal] = useState(false)
  const [editProduct, setEditProduct] = useState(null)

  if (!isAdmin) {
    return (
      <div className="admin-denied page-enter">
        <div className="container">
          <div className="empty-state">
            <Users size={64} />
            <h3>Không có quyền truy cập</h3>
            <p>Trang này chỉ dành cho quản lí</p>
            <button className="btn-primary" onClick={() => navigate('/')} style={{ marginTop: 20, display: 'inline-flex' }}>
              Về trang chủ
            </button>
          </div>
        </div>
      </div>
    )
  }

  const stats = [
    { icon: <ShoppingBag size={28} />, label: 'Tổng đơn hàng', value: orders.length, color: '#3498db' },
    { icon: <Package size={28} />, label: 'Sản phẩm', value: products.length, color: '#27ae60' },
    { icon: <TrendingUp size={28} />, label: 'Doanh thu', value: formatPrice(orders.reduce((s, o) => s + o.total, 0)), color: '#e74c3c' },
    { icon: <Users size={28} />, label: 'Khách hàng', value: '1,234', color: '#9b59b6' },
  ]

  const deleteProduct = (id) => {
    if (confirm('Xóa sản phẩm này?')) setProducts(ps => ps.filter(p => p._id !== id))
  }

  const updateOrderStatus = (id, status) => {
    setOrders(os => os.map(o => o._id === id ? { ...o, status } : o))
  }

  return (
    <div className="admin-page page-enter">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-logo">⚙️ Quản Lí</div>
        <nav className="sidebar-nav">
          {[
            { key: 'dashboard', label: 'Tổng quan', icon: <BarChart2 size={20} /> },
            { key: 'products', label: 'Sản phẩm', icon: <Package size={20} /> },
            { key: 'orders', label: 'Đơn hàng', icon: <ShoppingBag size={20} /> },
            { key: 'categories', label: 'Danh mục', icon: <Tag size={20} /> },
            { key: 'coupons', label: 'Mã giảm giá', icon: <Tag size={20} /> },
          ].map(item => (
            <button
              key={item.key}
              className={`sidebar-item ${tab === item.key ? 'active' : ''}`}
              onClick={() => setTab(item.key)}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <main className="admin-main">
        {/* Dashboard */}
        {tab === 'dashboard' && (
          <div className="admin-section">
            <h1>Tổng quan</h1>
            <div className="stats-grid">
              {stats.map((s, i) => (
                <div className="stat-card" key={i} style={{ '--stat-color': s.color }}>
                  <div className="stat-icon">{s.icon}</div>
                  <div>
                    <p className="stat-val">{s.value}</p>
                    <p className="stat-lbl">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2 style={{ marginTop: 40, marginBottom: 20 }}>Đơn hàng gần đây</h2>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr><th>Mã</th><th>Khách hàng</th><th>Ngày</th><th>Tổng tiền</th><th>Trạng thái</th></tr>
                </thead>
                <tbody>
                  {orders.slice(0, 4).map(o => (
                    <tr key={o._id}>
                      <td>#{o._id}</td>
                      <td>{o.customer}</td>
                      <td>{o.date}</td>
                      <td><strong style={{ color: '#c0392b' }}>{formatPrice(o.total)}</strong></td>
                      <td>
                        <span className="status-tag" style={{ color: statusColors[o.status], background: statusColors[o.status] + '1A' }}>
                          {statusLabels[o.status]}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Products */}
        {tab === 'products' && (
          <div className="admin-section">
            <div className="section-toolbar">
              <h1>Quản lí sản phẩm</h1>
              <button className="add-btn-admin" onClick={() => { setEditProduct(null); setShowProductModal(true) }}>
                <Plus size={18} /> Thêm sản phẩm
              </button>
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr><th>Ảnh</th><th>Tên sản phẩm</th><th>Giá</th><th>Đánh giá</th><th>Thao tác</th></tr>
                </thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p._id}>
                      <td><img src={p.image} alt={p.name} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 8 }} /></td>
                      <td><strong>{p.name}</strong></td>
                      <td style={{ color: '#c0392b', fontWeight: 700 }}>{formatPrice(p.price)}</td>
                      <td>⭐ {p.rating}</td>
                      <td>
                        <div className="row-actions">
                          <button className="act-btn edit" onClick={() => { setEditProduct(p); setShowProductModal(true) }}>
                            <Edit size={15} />
                          </button>
                          <button className="act-btn delete" onClick={() => deleteProduct(p._id)}>
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders */}
        {tab === 'orders' && (
          <div className="admin-section">
            <h1>Quản lí đơn hàng</h1>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr><th>Mã</th><th>Khách hàng</th><th>Ngày</th><th>Tổng</th><th>Trạng thái</th></tr>
                </thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o._id}>
                      <td>#{o._id}</td>
                      <td>{o.customer}</td>
                      <td>{o.date}</td>
                      <td><strong style={{ color: '#c0392b' }}>{formatPrice(o.total)}</strong></td>
                      <td>
                        <select
                          value={o.status}
                          onChange={e => updateOrderStatus(o._id, e.target.value)}
                          className="status-select"
                          style={{ color: statusColors[o.status] }}
                        >
                          {Object.entries(statusLabels).map(([k, v]) => (
                            <option key={k} value={k}>{v}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Categories */}
        {tab === 'categories' && (
          <div className="admin-section">
            <div className="section-toolbar">
              <h1>Quản lí danh mục</h1>
              <button className="add-btn-admin"><Plus size={18} /> Thêm danh mục</button>
            </div>
            <div className="cat-grid-admin">
              {categories.map(cat => (
                <div key={cat._id} className="cat-admin-card">
                  <span className="cat-icon">{cat.icon}</span>
                  <strong>{cat.name}</strong>
                  <div className="row-actions">
                    <button className="act-btn edit"><Edit size={15} /></button>
                    <button className="act-btn delete"><Trash2 size={15} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Coupons */}
        {tab === 'coupons' && (
          <div className="admin-section">
            <div className="section-toolbar">
              <h1>Quản lí mã giảm giá</h1>
              <button className="add-btn-admin"><Plus size={18} /> Tạo mã</button>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr><th>Mã</th><th>Loại giảm</th><th>Giá trị</th><th>Hạn dùng</th><th>Thao tác</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>WELCOME15</strong></td>
                    <td>Phần trăm</td>
                    <td>15%</td>
                    <td>31/12/2025</td>
                    <td><div className="row-actions"><button className="act-btn edit"><Edit size={15} /></button><button className="act-btn delete"><Trash2 size={15} /></button></div></td>
                  </tr>
                  <tr>
                    <td><strong>FREESHIP</strong></td>
                    <td>Miễn ship</td>
                    <td>20,000₫</td>
                    <td>30/06/2025</td>
                    <td><div className="row-actions"><button className="act-btn edit"><Edit size={15} /></button><button className="act-btn delete"><Trash2 size={15} /></button></div></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Product Modal */}
      {showProductModal && (
        <div className="modal-overlay" onClick={() => setShowProductModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editProduct ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}</h3>
              <button onClick={() => setShowProductModal(false)}><X size={20} /></button>
            </div>
            <div className="modal-body">
              <div className="field">
                <label>Tên sản phẩm</label>
                <input defaultValue={editProduct?.name} placeholder="Tên món ăn" />
              </div>
              <div className="field">
                <label>Giá (₫)</label>
                <input type="number" defaultValue={editProduct?.price} placeholder="65000" />
              </div>
              <div className="field">
                <label>Danh mục</label>
                <select defaultValue={editProduct?.category}>
                  {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                </select>
              </div>
              <div className="field">
                <label>Mô tả</label>
                <textarea defaultValue={editProduct?.description} rows={3} />
              </div>
              <div className="modal-footer">
                <button className="btn-ghost-sm" onClick={() => setShowProductModal(false)}>Hủy</button>
                <button className="btn-primary-sm" onClick={() => setShowProductModal(false)}>
                  {editProduct ? 'Lưu thay đổi' : 'Thêm mới'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
