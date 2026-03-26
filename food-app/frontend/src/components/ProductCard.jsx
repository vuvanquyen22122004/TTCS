import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Star, ShoppingCart, Heart, Tag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/foods'
import './ProductCard.css'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const navigate = useNavigate()
  const [added, setAdded] = useState(false)
  const [liked, setLiked] = useState(false)

  const handleAdd = (e) => {
    e.stopPropagation()
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null

  return (
    <div className="product-card" onClick={() => navigate(`/product/${product._id}`)}>
      {/* Image */}
      <div className="card-image">
        <img src={product.image} alt={product.name} loading="lazy" />

        {/* Badges */}
        <div className="card-badges">
          {discount && <span className="badge-sale">-{discount}%</span>}
          {product.isNew && <span className="badge-new">Mới</span>}
          {product.tags?.includes('bestseller') && (
            <span className="badge-best">🔥 Bán chạy</span>
          )}
        </div>

        {/* Like */}
        <button
          className={`like-btn ${liked ? 'liked' : ''}`}
          onClick={(e) => { e.stopPropagation(); setLiked(!liked) }}
        >
          <Heart size={18} fill={liked ? '#c0392b' : 'none'} />
        </button>
      </div>

      {/* Body */}
      <div className="card-body">
        <h3 className="card-name">{product.name}</h3>
        <p className="card-desc">{product.description}</p>

        <div className="card-rating">
          <Star size={14} fill="#f39c12" color="#f39c12" />
          <span>{product.rating}</span>
          <span className="reviews">({product.reviews})</span>
        </div>

        <div className="card-footer">
          <div className="card-prices">
            <span className="price-main">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="price-old">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          <button
            className={`add-btn ${added ? 'added' : ''}`}
            onClick={handleAdd}
          >
            {added ? '✓' : <ShoppingCart size={18} />}
          </button>
        </div>
      </div>
    </div>
  )
}
