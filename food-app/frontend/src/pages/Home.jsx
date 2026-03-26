import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Star, Clock, Truck, Shield } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/foods'
import './Home.css'

export default function Home() {
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState(null)

  const popular = products.filter(p => p.isPopular)
  const newest = products.filter(p => p.isNew)
  const filtered = activeCategory
    ? products.filter(p => p.category === activeCategory)
    : products.slice(0, 8)

  return (
    <div className="home page-enter">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-blob blob-1" />
          <div className="hero-blob blob-2" />
          <div className="hero-pattern" />
        </div>
        <div className="hero-content container">
          <div className="hero-text">
            <span className="hero-tag">🍜 Ẩm Thực Truyền Thống</span>
            <h1>
              Hương vị Việt<br />
              <em>tươi ngon mỗi ngày</em>
            </h1>
            <p>Từ phở bò hầm xương đến cơm tấm sườn nướng — chúng tôi mang ẩm thực Việt đậm đà ngay đến cửa nhà bạn.</p>
            <div className="hero-actions">
              <Link to="/menu" className="btn-primary">
                Xem thực đơn <ArrowRight size={20} />
              </Link>
              <Link to="/about" className="btn-ghost">Tìm hiểu thêm</Link>
            </div>

            <div className="hero-stats">
              <div className="stat">
                <span className="stat-num">50+</span>
                <span className="stat-label">Món ăn</span>
              </div>
              <div className="stat-divider" />
              <div className="stat">
                <span className="stat-num">4.8★</span>
                <span className="stat-label">Đánh giá</span>
              </div>
              <div className="stat-divider" />
              <div className="stat">
                <span className="stat-num">1200+</span>
                <span className="stat-label">Khách hàng</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card-float card-f1">
              <img src="https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=300&q=80" alt="Phở" />
            </div>
            <div className="hero-card-float card-f2">
              <img src="https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=300&q=80" alt="Cơm" />
            </div>
            <div className="hero-card-float card-f3">
              <img src="https://images.unsplash.com/photo-1562802378-063ec186a863?w=300&q=80" alt="Gỏi" />
            </div>
            <div className="hero-rating-badge">
              <Star size={16} fill="#f39c12" color="#f39c12" />
              <span>4.9 · Tuyệt vời</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features container">
        {[
          { icon: <Truck size={28} />, title: 'Giao hàng nhanh', desc: 'Trong vòng 30–45 phút' },
          { icon: <Shield size={28} />, title: 'An toàn thực phẩm', desc: 'Nguyên liệu tươi sạch 100%' },
          { icon: <Star size={28} />, title: 'Chất lượng đảm bảo', desc: 'Hơn 1200 đánh giá 5 sao' },
          { icon: <Clock size={28} />, title: 'Mở cửa 7 ngày', desc: '10:00 — 22:00 hàng ngày' },
        ].map((f, i) => (
          <div className="feature-card" key={i}>
            <div className="feature-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Categories */}
      <section className="section container">
        <div className="section-header">
          <h2>Danh mục món ăn</h2>
          <p>Khám phá đầy đủ các hương vị từ ba miền Bắc - Trung - Nam</p>
        </div>
        <div className="category-grid">
          <button
            className={`cat-chip ${!activeCategory ? 'active' : ''}`}
            onClick={() => setActiveCategory(null)}
          >
            Tất cả
          </button>
          {categories.map(cat => (
            <button
              key={cat._id}
              className={`cat-chip ${activeCategory === cat._id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat._id)}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* Products grid */}
      <section className="section container">
        <div className="section-header">
          <h2>{activeCategory ? categories.find(c => c._id === activeCategory)?.name : 'Tất cả món ăn'}</h2>
          <Link to="/menu" className="see-all">Xem tất cả <ArrowRight size={16} /></Link>
        </div>
        <div className="product-grid">
          {filtered.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      </section>

      {/* Popular */}
      {!activeCategory && (
        <section className="section-dark">
          <div className="container">
            <div className="section-header inverted">
              <h2>🔥 Món bán chạy nhất</h2>
              <Link to="/menu" className="see-all inverted">Xem thêm <ArrowRight size={16} /></Link>
            </div>
            <div className="product-grid">
              {popular.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="cta-banner container">
        <div className="cta-content">
          <h2>Đặt hàng ngay hôm nay</h2>
          <p>Nhận ngay mã giảm giá 15% cho đơn hàng đầu tiên của bạn</p>
          <Link to="/register" className="btn-primary">Đăng ký ngay</Link>
        </div>
        <div className="cta-img">🥢</div>
      </section>
    </div>
  )
}
