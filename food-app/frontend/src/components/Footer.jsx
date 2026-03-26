import { Link } from 'react-router-dom'
import { ChefHat, Phone, MapPin, Mail, Facebook, Instagram } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <ChefHat size={32} />
            <span>Đồ Ăn <em>Việt</em></span>
          </Link>
          <p>Hương vị truyền thống Việt Nam — được chắt lọc từ những công thức lâu đời và nguyên liệu tươi sạch mỗi ngày.</p>
          <div className="footer-socials">
            <a href="#"><Facebook size={20} /></a>
            <a href="#"><Instagram size={20} /></a>
          </div>
        </div>

        <div className="footer-links">
          <h4>Liên kết</h4>
          <ul>
            <li><Link to="/">Trang chủ</Link></li>
            <li><Link to="/menu">Thực đơn</Link></li>
            <li><Link to="/about">Về chúng tôi</Link></li>
            <li><Link to="/cart">Giỏ hàng</Link></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Tài khoản</h4>
          <ul>
            <li><Link to="/login">Đăng nhập</Link></li>
            <li><Link to="/register">Đăng ký</Link></li>
            <li><Link to="/orders">Lịch sử đặt hàng</Link></li>
            <li><Link to="/profile">Hồ sơ cá nhân</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Liên hệ</h4>
          <div className="contact-item"><MapPin size={16} /><span>123 Đường Ẩm Thực, Q.1, TP.HCM</span></div>
          <div className="contact-item"><Phone size={16} /><span>028 1234 5678</span></div>
          <div className="contact-item"><Mail size={16} /><span>hello@doanviet.vn</span></div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Đồ Ăn Việt. Tất cả quyền được bảo lưu.</p>
      </div>
    </footer>
  )
}
