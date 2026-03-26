import { Link } from 'react-router-dom'
import { MapPin, Phone, Clock, Mail } from 'lucide-react'
import './About.css'

export default function About() {
  return (
    <div className="about-page page-enter">
      <div className="about-hero">
        <div className="container">
          <span className="hero-tag">🍜 Câu chuyện của chúng tôi</span>
          <h1>Đồ Ăn Việt — Hương vị <em>từ trái tim</em></h1>
          <p>Được thành lập năm 2018, chúng tôi mang sứ mệnh giữ gìn và lan tỏa ẩm thực Việt truyền thống đến từng gia đình Việt Nam.</p>
        </div>
      </div>

      <div className="about-story container">
        <div className="story-text">
          <h2>Hành trình của chúng tôi</h2>
          <p>Bắt đầu từ một căn bếp nhỏ ở Hội An, chúng tôi đã học cách nấu những món ăn truyền thống từ các đầu bếp lão làng với hàng thập kỷ kinh nghiệm. Mỗi công thức đều được gìn giữ cẩn thận và truyền lại từ thế hệ này sang thế hệ khác.</p>
          <p>Ngày nay, chúng tôi phục vụ hơn 1.200 khách hàng mỗi ngày với thực đơn đa dạng gồm hơn 50 món ăn đặc sắc từ Bắc chí Nam.</p>
          <Link to="/menu" className="btn-primary" style={{ display: 'inline-flex', marginTop: 16 }}>Xem thực đơn</Link>
        </div>
        <div className="story-img">
          <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&q=80" alt="Nhà bếp" />
        </div>
      </div>

      <div className="about-values">
        <div className="container">
          <h2>Giá trị cốt lõi</h2>
          <div className="values-grid">
            {[
              { icon: '🌿', title: 'Nguyên liệu tươi sạch', desc: 'Chúng tôi chọn nguyên liệu tươi mỗi sáng từ các nông trại uy tín, đảm bảo chất lượng tốt nhất.' },
              { icon: '👨‍🍳', title: 'Đầu bếp giàu kinh nghiệm', desc: 'Đội ngũ đầu bếp với hơn 20 năm kinh nghiệm, am hiểu sâu sắc về ẩm thực Việt truyền thống.' },
              { icon: '🚀', title: 'Giao hàng nhanh chóng', desc: 'Cam kết giao hàng trong vòng 45 phút với đội ngũ shipper chuyên nghiệp, nhiệt tình.' },
              { icon: '💚', title: 'Phục vụ tận tâm', desc: 'Khách hàng là trung tâm — chúng tôi luôn lắng nghe và không ngừng cải thiện dịch vụ.' },
            ].map((v, i) => (
              <div className="value-card" key={i}>
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="about-contact container">
        <h2>Liên hệ với chúng tôi</h2>
        <div className="contact-grid">
          {[
            { icon: <MapPin size={24} />, title: 'Địa chỉ', text: '123 Đường Ẩm Thực, Q.1, TP.HCM' },
            { icon: <Phone size={24} />, title: 'Điện thoại', text: '028 1234 5678' },
            { icon: <Mail size={24} />, title: 'Email', text: 'hello@doanviet.vn' },
            { icon: <Clock size={24} />, title: 'Giờ mở cửa', text: '10:00 — 22:00 (Tất cả các ngày)' },
          ].map((c, i) => (
            <div className="contact-card" key={i}>
              <div className="contact-icon">{c.icon}</div>
              <div>
                <p className="contact-title">{c.title}</p>
                <p className="contact-text">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
