import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, ChefHat } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { authAPI } from '../services/api'
import './Auth.css'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirect = searchParams.get('redirect') || '/'

  const [form, setForm] = useState({ email: '', password: '' })
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      // Khi có backend thật: const res = await authAPI.login(form)
      // Mock login for demo:
      await new Promise(r => setTimeout(r, 800))
      const mockUser = { _id: '1', name: 'Nguyễn Văn A', email: form.email, role: form.email.includes('admin') ? 'admin' : 'user' }
      login(mockUser, 'mock-token-123')
      navigate(redirect)
    } catch (err) {
      setError(err.response?.data?.message || 'Email hoặc mật khẩu không đúng')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page page-enter">
      <div className="auth-left">
        <div className="auth-left-content">
          <ChefHat size={48} />
          <h2>Chào mừng trở lại!</h2>
          <p>Đăng nhập để đặt món, theo dõi đơn hàng và khám phá ưu đãi độc quyền.</p>
          <div className="auth-features">
            <div className="auth-feature">🍜 Đặt hàng nhanh chóng</div>
            <div className="auth-feature">📦 Theo dõi đơn hàng real-time</div>
            <div className="auth-feature">🎁 Ưu đãi thành viên</div>
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-wrap">
          <div className="auth-logo">
            <ChefHat size={32} />
            <span>Đồ Ăn Việt</span>
          </div>

          <h1>Đăng nhập</h1>
          <p className="auth-sub">Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link></p>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="field">
              <label>Email</label>
              <div className="input-wrap">
                <Mail size={18} />
                <input
                  type="email"
                  name="email"
                  placeholder="email@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="field">
              <label>
                Mật khẩu
                <Link to="/forgot-password" className="forgot-link">Quên mật khẩu?</Link>
              </label>
              <div className="input-wrap">
                <Lock size={18} />
                <input
                  type={showPwd ? 'text' : 'password'}
                  name="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                  required
                  autoComplete="current-password"
                />
                <button type="button" className="pwd-toggle" onClick={() => setShowPwd(!showPwd)}>
                  {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? <span className="btn-loading" /> : 'Đăng nhập'}
            </button>
          </form>

          <div className="auth-demo">
            <p>Demo: Nhập bất kỳ email nào để đăng nhập</p>
            <p>Admin: dùng email có chứa "admin"</p>
          </div>
        </div>
      </div>
    </div>
  )
}
