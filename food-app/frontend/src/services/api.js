import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

// Attach token to every request
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Handle 401 globally
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// ─── Auth ────────────────────────────────────
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
}

// ─── Products ────────────────────────────────
export const productAPI = {
  getAll: (params) => api.get('/products', { params }),
  getById: (id) => api.get(`/products/${id}`),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`),
  search: (q) => api.get('/products/search', { params: { q } }),
}

// ─── Categories ──────────────────────────────
export const categoryAPI = {
  getAll: () => api.get('/categories'),
  create: (data) => api.post('/categories', data),
  update: (id, data) => api.put(`/categories/${id}`, data),
  delete: (id) => api.delete(`/categories/${id}`),
}

// ─── Orders ──────────────────────────────────
export const orderAPI = {
  create: (data) => api.post('/orders', data),
  getMyOrders: () => api.get('/orders/me'),
  getById: (id) => api.get(`/orders/${id}`),
  getAll: (params) => api.get('/orders', { params }),        // admin
  updateStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
}

// ─── Coupons ─────────────────────────────────
export const couponAPI = {
  validate: (code) => api.post('/coupons/validate', { code }),
  getAll: () => api.get('/coupons'),
  create: (data) => api.post('/coupons', data),
  update: (id, data) => api.put(`/coupons/${id}`, data),
  delete: (id) => api.delete(`/coupons/${id}`),
}

// ─── Stats (admin) ────────────────────────────
export const statsAPI = {
  getSummary: () => api.get('/stats/summary'),
  getRevenue: () => api.get('/stats/revenue'),
}

// ─── Chat ─────────────────────────────────────
export const chatAPI = {
  getMessages: (friendId) => api.get(`/chat/${friendId}`),
  sendMessage: (data) => api.post('/chat', data),
}

// ─── Friends ──────────────────────────────────
export const friendAPI = {
  getList: () => api.get('/friends'),
  add: (userId) => api.post('/friends', { userId }),
  remove: (userId) => api.delete(`/friends/${userId}`),
}

export default api
