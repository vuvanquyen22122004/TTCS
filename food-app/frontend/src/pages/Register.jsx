import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { User, Mail, Lock, Eye, EyeOff, ChefHat, Phone } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import './Auth.css'

export default function Register() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' })
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirmPassword) {
      setError('Mật khẩu xác nhận không khớp')
      return
    }
    if (form.password.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự')
      return
    }
    setLoading(true)
    try {
      await new Promise(r => setTimeout(r, 800))
      const mockUser = { _id: '2', name: form.name, email: form.email, role: 'user' }
      login(mockUser, 'mock-token-new')
      navigate('/')
    } catch (err) {
      setError('Đăng ký thất bại, vui lòng thử lại')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page page-enter">
      <div className="auth-left">
        <div className="auth-left-content">
          <ChefHat size={48} />
          <h2>Tham gia cùng chúng tôi!</h2>
          <p>Tạo tài khoản để trải nghiệm ẩm thực Việt đích thực ngay tại nhà bạn.</p>
          <div className="auth-features">
            <div className="auth-feature">🎁 Giảm 15% cho đơn đầu tiên</div>
            <div className="auth-feature">🚀 Đặt hàng siêu nhanh</div>
            <div className="auth-feature">💬 Chat với nhà hàng</div>
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-wrap">
          <div className="auth-logo">
            <ChefHat size={32} />
            <span>Đồ Ăn Việt</span>
          </div>

          <h1>Tạo tài khoản</h1>
          <p className="auth-sub">Đã có tài khoản? <Link to="/login">Đăng nhập</Link></p>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="field">
              <label>Họ và tên</label>
              <div className="input-wrap">
                <User size={18} />
                <input type="text" name="name" placeholder="Nguyễn Văn A" value={form.name} onChange={handleChange} required />
              </div>
            </div>

            <div className="field">
              <label>Email</label>
              <div className="input-wrap">
                <Mail size={18} />
                <input type="email" name="email" placeholder="email@example.com" value={form.email} onChange={handleChange} required />
              </div>
            </div>

            <div className="field">
              <label>Số điện thoại</label>
              <div className="input-wrap">
                <Phone size={18} />
                <input type="tel" name="phone" placeholder="0912 345 678" value={form.phone} onChange={handleChange} />
              </div>
            </div>

            <div className="field">
              <label>Mật khẩu</label>
              <div className="input-wrap">
                <Lock size={18} />
                <input
                  type={showPwd ? 'text' : 'password'}
                  name="password"
                  placeholder="Ít nhất 6 ký tự"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
                <button type="button" className="pwd-toggle" onClick={() => setShowPwd(!showPwd)}>
                  {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="field">
              <label>Xác nhận mật khẩu</label>
              <div className="input-wrap">
                <Lock size={18} />
                <input
                  type={showPwd ? 'text' : 'password'}
                  name="confirmPassword"
                  placeholder="Nhập lại mật khẩu"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? <span className="btn-loading" /> : 'Đăng ký'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
