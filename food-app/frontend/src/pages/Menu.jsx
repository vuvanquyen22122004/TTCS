import { useState, useMemo } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/foods'
import './Menu.css'

export default function Menu() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [sortBy, setSortBy] = useState('default')
  const [priceRange, setPriceRange] = useState([0, 200000])
  const [showFilters, setShowFilters] = useState(false)

  const filtered = useMemo(() => {
    let result = [...products]

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      )
    }

    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory)
    }

    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])

    switch (sortBy) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break
      case 'price-desc': result.sort((a, b) => b.price - a.price); break
      case 'rating': result.sort((a, b) => b.rating - a.rating); break
      case 'popular': result.sort((a, b) => b.reviews - a.reviews); break
      default: break
    }

    return result
  }, [search, selectedCategory, sortBy, priceRange])

  const clearFilters = () => {
    setSearch('')
    setSelectedCategory('')
    setSortBy('default')
    setPriceRange([0, 200000])
  }

  const hasFilters = search || selectedCategory || sortBy !== 'default'

  return (
    <div className="menu-page page-enter">
      {/* Header */}
      <div className="menu-header">
        <div className="container">
          <h1>Thực đơn đầy đủ</h1>
          <p>Khám phá {products.length}+ món ăn đặc sắc từ ẩm thực Việt</p>
        </div>
      </div>

      <div className="menu-body container">
        {/* Search & Sort bar */}
        <div className="menu-toolbar">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Tìm kiếm món ăn..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button onClick={() => setSearch('')}><X size={16} /></button>
            )}
          </div>

          <div className="toolbar-right">
            <select
              className="sort-select"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="default">Mặc định</option>
              <option value="price-asc">Giá tăng dần</option>
              <option value="price-desc">Giá giảm dần</option>
              <option value="rating">Đánh giá cao</option>
              <option value="popular">Phổ biến nhất</option>
            </select>

            <button
              className={`filter-toggle ${showFilters ? 'active' : ''}`}
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal size={18} />
              Lọc
            </button>

            {hasFilters && (
              <button className="clear-btn" onClick={clearFilters}>
                <X size={16} /> Xóa lọc
              </button>
            )}
          </div>
        </div>

        {/* Categories */}
        <div className="menu-cats">
          <button
            className={`cat-chip ${!selectedCategory ? 'active' : ''}`}
            onClick={() => setSelectedCategory('')}
          >
            Tất cả
          </button>
          {categories.map(cat => (
            <button
              key={cat._id}
              className={`cat-chip ${selectedCategory === cat._id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat._id)}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        {/* Filter panel */}
        {showFilters && (
          <div className="filter-panel">
            <div className="filter-group">
              <label>Khoảng giá</label>
              <div className="price-inputs">
                <input
                  type="number"
                  value={priceRange[0]}
                  onChange={e => setPriceRange([+e.target.value, priceRange[1]])}
                  placeholder="Từ"
                />
                <span>—</span>
                <input
                  type="number"
                  value={priceRange[1]}
                  onChange={e => setPriceRange([priceRange[0], +e.target.value])}
                  placeholder="Đến"
                />
                <span>₫</span>
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        <div className="menu-results-info">
          <span>Tìm thấy <strong>{filtered.length}</strong> món ăn</span>
        </div>

        {filtered.length > 0 ? (
          <div className="product-grid">
            {filtered.map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={64} />
            <h3>Không tìm thấy món ăn</h3>
            <p>Thử thay đổi từ khóa hoặc bộ lọc</p>
            <button className="btn-primary" onClick={clearFilters} style={{ marginTop: 16 }}>
              Xóa bộ lọc
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
