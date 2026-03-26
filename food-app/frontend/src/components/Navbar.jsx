import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { ShoppingCart, User, LogOut, Menu, X, ChefHat, Search, Package } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import './Navbar.css'

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth()
  const { totalItems } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [userDropdown, setUserDropdown] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setUserDropdown(false)
  }, [location.pathname])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        {/* Logo */}
        <Link to="/" className="logo">
          <ChefHat size={28} />
          <span className="logo-text">Đồ Ăn <em>Việt</em></span>
        </Link>

        {/* Desktop nav links */}
        <ul className="nav-links">
          <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>Trang chủ</Link></li>
          <li><Link to="/menu" className={location.pathname === '/menu' ? 'active' : ''}>Thực đơn</Link></li>
          <li><Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>Về chúng tôi</Link></li>
        </ul>

        {/* Actions */}
        <div className="nav-actions">
          {/* Search */}
          <button className="icon-btn" onClick={() => navigate('/menu')} aria-label="Tìm kiếm">
            <Search size={20} />
          </button>

          {/* Cart */}
          <Link to="/cart" className="icon-btn cart-btn" aria-label="Giỏ hàng">
            <ShoppingCart size={20} />
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </Link>

          {/* User */}
          {user ? (
            <div className="user-menu">
              <button className="user-avatar-btn" onClick={() => setUserDropdown(!userDropdown)}>
                <div className="avatar">{user.name?.[0]?.toUpperCase() || 'U'}</div>
              </button>
              {userDropdown && (
                <div className="dropdown">
                  <div className="dropdown-header">
                    <p className="dropdown-name">{user.name}</p>
                    <p className="dropdown-email">{user.email}</p>
                  </div>
                  <Link to="/profile" className="dropdown-item">
                    <User size={16} /> Hồ sơ cá nhân
                  </Link>
                  <Link to="/orders" className="dropdown-item">
                    <Package size={16} /> Lịch sử đặt hàng
                  </Link>
                  {isAdmin && (
                    <Link to="/admin" className="dropdown-item admin-link">
                      <ChefHat size={16} /> Quản lí
                    </Link>
                  )}
                  <hr className="dropdown-divider" />
                  <button className="dropdown-item logout" onClick={handleLogout}>
                    <LogOut size={16} /> Đăng xuất
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="btn-login">Đăng nhập</Link>
          )}

          {/* Mobile toggle */}
          <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mobile-menu">
          <Link to="/">🏠 Trang chủ</Link>
          <Link to="/menu">🍜 Thực đơn</Link>
          <Link to="/cart">🛒 Giỏ hàng {totalItems > 0 && `(${totalItems})`}</Link>
          {user ? (
            <>
              <Link to="/profile">👤 Hồ sơ</Link>
              <Link to="/orders">📦 Lịch sử</Link>
              {isAdmin && <Link to="/admin">⚙️ Quản lí</Link>}
              <button onClick={handleLogout}>🚪 Đăng xuất</button>
            </>
          ) : (
            <>
              <Link to="/login">🔑 Đăng nhập</Link>
              <Link to="/register">✨ Đăng ký</Link>
            </>
          )}
        </div>
      )}
    </nav>
  )
}
