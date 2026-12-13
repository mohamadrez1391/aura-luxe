import { create } from 'zustand'
import api from './api'

export const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  loading: false,

  setUser: (user) => set({ user, isAuthenticated: !!user }),

  login: (userData, tokens) => {
    localStorage.setItem('access_token', tokens.access)
    localStorage.setItem('refresh_token', tokens.refresh)
    set({ user: userData, isAuthenticated: true })
  },

  logout: () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    set({ user: null, isAuthenticated: false })
  },

  fetchProfile: async () => {
    try {
      const { data } = await api.get('/user/profile/')
      set({ user: data, isAuthenticated: true })
    } catch {
      set({ user: null, isAuthenticated: false })
    }
  },
}))

export const useCartStore = create((set, get) => ({
  items: [],
  totalPrice: 0,
  totalItems: 0,
  loading: false,

  fetchCart: async () => {
    set({ loading: true })
    try {
      const { data } = await api.get('/cart/')
      set({
        items: data.items || [],
        totalPrice: data.total_price || 0,
        totalItems: data.total_items || 0,
        loading: false,
      })
    } catch {
      set({ loading: false })
    }
  },

  addItem: async (productId, quantity = 1) => {
    try {
      const { data } = await api.post('/cart/add/', { product_id: productId, quantity })
      set({
        items: data.items || [],
        totalPrice: data.total_price || 0,
        totalItems: data.total_items || 0,
      })
      return true
    } catch {
      return false
    }
  },

  updateItem: async (itemId, quantity) => {
    try {
      const { data } = await api.put(`/cart/item/${itemId}/`, { quantity })
      set({
        items: data.items || [],
        totalPrice: data.total_price || 0,
        totalItems: data.total_items || 0,
      })
    } catch {}
  },

  removeItem: async (itemId) => {
    try {
      const { data } = await api.delete(`/cart/item/${itemId}/delete/`)
      set({
        items: data.items || [],
        totalPrice: data.total_price || 0,
        totalItems: data.total_items || 0,
      })
    } catch {}
  },
}))

export const useProductStore = create((set) => ({
  products: [],
  featuredProducts: [],
  currentProduct: null,
  categories: [],
  loading: false,

  fetchProducts: async (params = {}) => {
    set({ loading: true })
    try {
      const { data } = await api.get('/products/', { params })
      set({ products: data.results || data, loading: false })
    } catch {
      set({ loading: false })
    }
  },

  fetchFeatured: async () => {
    try {
      const { data } = await api.get('/products/featured/')
      set({ featuredProducts: data })
    } catch {}
  },

  fetchProduct: async (slug) => {
    set({ loading: true })
    try {
      const { data } = await api.get(`/products/${slug}/`)
      set({ currentProduct: data, loading: false })
    } catch {
      set({ loading: false })
    }
  },

  fetchCategories: async () => {
    try {
      const { data } = await api.get('/categories/')
      set({ categories: data.results || data })
    } catch {}
  },
}))
