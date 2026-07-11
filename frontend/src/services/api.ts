import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || '/api'

export const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
})

// Attach JWT token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('pps_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

// Handle 401 globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('pps_token')
      localStorage.removeItem('pps_user')
      window.dispatchEvent(new Event('auth:logout'))
    }
    return Promise.reject(error)
  }
)

// ── Auth ──────────────────────────────────────────────────────────────────────
export const authAPI = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  updatePassword: (data: any) => api.put('/auth/update-password', data),
}

// ── Perfumes ──────────────────────────────────────────────────────────────────
export const perfumeAPI = {
  getAll: (params?: any) => api.get('/perfumes', { params }),
  getOne: (id: string) => api.get(`/perfumes/${id}`),
  getTrending: () => api.get('/perfumes/trending'),
  getFeatured: () => api.get('/perfumes/featured'),
  getNotes: () => api.get('/perfumes/notes'),
  getBrands: () => api.get('/perfumes/brands'),
  compare: (a: string, b: string) => api.get('/perfumes/compare', { params: { a, b } }),
  addReview: (id: string, data: any) => api.post(`/perfumes/${id}/reviews`, data),
  indianCollections: () => api.get('/perfumes/indian-collections'),
}

// ── Recommendations ───────────────────────────────────────────────────────────
export const recommendationAPI = {
  get: (data: any) => api.post('/recommendations', data),
  getHistory: (params?: any) => api.get('/recommendations/history', { params }),
}

// ── Users ─────────────────────────────────────────────────────────────────────
export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data: any) => api.put('/users/profile', data),
  getFavorites: (params?: any) => api.get('/users/favorites', { params }),
  toggleFavorite: (perfumeId: string) => api.post(`/users/favorites/${perfumeId}`),
  checkFavorite: (perfumeId: string) => api.get(`/users/favorites/${perfumeId}/check`),
}

// ── Admin ─────────────────────────────────────────────────────────────────────
export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  createPerfume: (data: any) => api.post('/admin/perfumes', data),
  updatePerfume: (id: string, data: any) => api.put(`/admin/perfumes/${id}`, data),
  deletePerfume: (id: string) => api.delete(`/admin/perfumes/${id}`),
  getUsers: (params?: any) => api.get('/admin/users', { params }),
  toggleUser: (id: string) => api.patch(`/admin/users/${id}/toggle`),
}
