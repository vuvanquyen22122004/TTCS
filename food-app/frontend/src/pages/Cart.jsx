import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Minus, Plus, Trash2, ShoppingBag, Tag, ArrowRight, ArrowLeft } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { formatPrice } from '../data/foods'
import './Cart.css'

const SHIPPING_FEE = 20000
const FREE_SHIPPING_THRESHOLD = 200000

export default function Cart() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [couponCode, setCouponCode] = useState('')
  const [couponDiscount, setCouponDiscount] = useState(0)
  const [couponMsg, setCouponMsg] = useState('')

  const applyCoupon = () => {
    // Mock coupon validation
    if (couponCode.toUpperCase() === 'WELCOME15') {
      const discount = Math.round(totalPrice * 0.15)
      setCouponDiscount(discount)
      setCouponMsg(`✅ Áp dụng thành công! Giảm ${formatPrice(discount)}`)
    } else if (couponCode.toUpperCase() === 'FREESHIP') {
      setCouponDiscount(SHIPPING_FEE)
      setCouponMsg('✅ Miễn phí vận chuyển!')
    } else {
      setCouponDiscount(0)
      setCouponMsg('❌ Mã giảm giá không hợp lệ')
    }
  }

  const shipping = totalPrice >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
  const finalTotal = totalPrice + shipping - couponDiscount

  const handleCheckout = () => {
    if (!user) {
      navigate('/login?redirect=/cart')
      return
    }
    navigate('/checkout')
  }

  if (items.length === 0) {
    return (
      <div className="cart-empty page-enter">
        <div className="container">
          <div className="empty-state">
            <ShoppingBag size={80} />
            <h3>Giỏ hàng trống</h3>
            <p>Bạn chưa thêm món ăn nào vào giỏ hàng</p>
            <Link to="/menu" className="btn-primary" style={{ marginTop: 24, display: 'inline-flex' }}>
              <ArrowLeft size={18} /> Xem thực đơn
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page page-enter">
      <div className="cart-header">
        <div className="container">
          <h1>Giỏ hàng của bạn</h1>
          <p>{items.length} món · {formatPrice(totalPrice)}</p>
        </div>
      </div>

      <div className="cart-body container">
        <div className="cart-items">
          <div className="cart-items-header">
            <h2>Danh sách món ăn</h2>
            <button className="clear-all-btn" onClick={clearCart}>
              <Trash2 size={16} /> Xóa tất cả
            </button>
          </div>

          {items.map(item => (
            <div className="cart-item" key={item._id}>
              <img src={item.image} alt={item.name} className="item-img" />

              <div className="item-info">
                <h3>{item.name}</h3>
                <p>{item.description?.slice(0, 60)}...</p>
                <span className="item-unit-price">{formatPrice(item.price)} / món</span>
              </div>

              <div className="item-qty">
                <button
                  className="qty-btn"
                  onClick={() => updateQuantity(item._id, item.quantity - 1)}
                >
                  <Minus size={16} />
                </button>
                <span>{item.quantity}</span>
                <button
                  className="qty-btn"
                  onClick={() => updateQuantity(item._id, item.quantity + 1)}
                >
                  <Plus size={16} />
                </button>
              </div>

              <div className="item-total">
                {formatPrice(item.price * item.quantity)}
              </div>

              <button
                className="item-remove"
                onClick={() => removeItem(item._id)}
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="cart-summary">
          <h2>Tổng đơn hàng</h2>

          {/* Coupon */}
          <div className="coupon-section">
            <label><Tag size={16} /> Mã giảm giá</label>
            <div className="coupon-input">
              <input
                type="text"
                placeholder="Nhập mã (WELCOME15, FREESHIP)"
                value={couponCode}
                onChange={e => setCouponCode(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && applyCoupon()}
              />
              <button onClick={applyCoupon}>Áp dụng</button>
            </div>
            {couponMsg && <p className="coupon-msg">{couponMsg}</p>}
          </div>

          {/* Breakdown */}
          <div className="summary-rows">
            <div className="summary-row">
              <span>Tạm tính</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className="summary-row">
              <span>Phí vận chuyển</span>
              <span className={shipping === 0 ? 'free' : ''}>
                {shipping === 0 ? 'Miễn phí 🎉' : formatPrice(shipping)}
              </span>
            </div>
            {couponDiscount > 0 && (
              <div className="summary-row discount">
                <span>Giảm giá</span>
                <span>-{formatPrice(couponDiscount)}</span>
              </div>
            )}
            {totalPrice < FREE_SHIPPING_THRESHOLD && (
              <div className="free-ship-hint">
                Thêm {formatPrice(FREE_SHIPPING_THRESHOLD - totalPrice)} để được miễn phí ship
              </div>
            )}
          </div>

          <div className="summary-total">
            <span>Tổng cộng</span>
            <span>{formatPrice(Math.max(0, finalTotal))}</span>
          </div>

          <button className="checkout-btn" onClick={handleCheckout}>
            {user ? 'Đặt hàng ngay' : 'Đăng nhập để đặt hàng'}
            <ArrowRight size={20} />
          </button>

          <Link to="/menu" className="continue-shopping">
            <ArrowLeft size={16} /> Tiếp tục mua sắm
          </Link>
        </div>
      </div>
    </div>
  )
}
