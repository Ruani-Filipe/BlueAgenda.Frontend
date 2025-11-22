import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../services/api'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || null)
  const loading = ref(false)
  const error = ref(null)

  const isAuthenticated = ref(!!token.value)

  const login = async (email, password) => {
    loading.value = true
    error.value = null
    try {
      const response = await api.post('/Auth/login', {
        email,
        password
      })

      if (response.data.success) {
        token.value = response.data.token
        user.value = response.data.user
        localStorage.setItem('token', token.value)
        localStorage.setItem('user', JSON.stringify(user.value))
        isAuthenticated.value = true
        return response.data
      } else {
        error.value = response.data.message || 'Erro ao fazer login'
      }
    } catch (err) {
      error.value = err.response?.data?.message || 'Erro na conexão'
      console.error('Login error:', err)
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    token.value = null
    user.value = null
    isAuthenticated.value = false
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    login,
    logout
  }
})