import { useState } from 'react'
import { User, Mail, Phone, MapPin, Save, Camera } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import './Profile.css'

export default function Profile() {
  const { user, login } = useAuth()
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    bio: user?.bio || '',
  })
  const [saved, setSaved] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    // Khi có backend: await authAPI.updateProfile(form)
    const updatedUser = { ...user, ...form }
    login(updatedUser, localStorage.getItem('token'))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="profile-page page-enter">
      <div className="profile-header">
        <div className="container">
          <h1>Hồ sơ cá nhân</h1>
          <p>Quản lý thông tin tài khoản của bạn</p>
        </div>
      </div>

      <div className="profile-body container">
        {/* Avatar section */}
        <div className="profile-avatar-card">
          <div className="avatar-wrap">
            <div className="big-avatar">{user?.name?.[0]?.toUpperCase() || 'U'}</div>
            <button className="avatar-edit"><Camera size={18} /></button>
          </div>
          <h2>{user?.name}</h2>
          <p>{user?.email}</p>
          <span className={`role-badge ${user?.role === 'admin' ? 'admin' : 'user'}`}>
            {user?.role === 'admin' ? '⚙️ Quản lí' : '👤 Khách hàng'}
          </span>
        </div>

        {/* Form */}
        <div className="profile-form-card">
          <h3>Thông tin cá nhân</h3>

          {saved && <div className="save-success">✅ Đã lưu thông tin thành công!</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="field">
                <label><User size={15} /> Họ và tên</label>
                <input name="name" value={form.name} onChange={handleChange} required />
              </div>
              <div className="field">
                <label><Mail size={15} /> Email</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label><Phone size={15} /> Số điện thoại</label>
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="0912 345 678" />
              </div>
              <div className="field">
                <label><MapPin size={15} /> Địa chỉ giao hàng</label>
                <input name="address" value={form.address} onChange={handleChange} placeholder="123 Đường ABC, Q.1, TP.HCM" />
              </div>
            </div>

            <div className="field">
              <label>Giới thiệu bản thân</label>
              <textarea
                name="bio"
                value={form.bio}
                onChange={handleChange}
                placeholder="Viết vài điều về bạn..."
                rows={3}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="save-btn">
                <Save size={18} /> Lưu thay đổi
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
