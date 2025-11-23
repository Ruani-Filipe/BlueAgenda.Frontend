import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../services/api'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref('')

  const isAuthenticated = computed(() => !!token.value && !!user.value)

  const loadUserFromStorage = () => {
    const storedUser = localStorage.getItem('user')
    const storedToken = localStorage.getItem('token')

    if (storedUser && storedToken) {
      try {
        user.value = JSON.parse(storedUser)
        token.value = storedToken
        console.log('Usuário carregado do localStorage:', user.value)
      } catch (err) {
        console.error('Erro ao parsear usuário do localStorage:', err)
        localStorage.removeItem('user')
        localStorage.removeItem('token')
      }
    }
  }

  const setUser = (userData) => {
    const formattedUser = {
      id: userData.id,
      email: userData.email,
      name: userData.name || userData.fullName
    }

    user.value = formattedUser
    localStorage.setItem('user', JSON.stringify(formattedUser))
    console.log('Usuário salvo (formatado):', formattedUser)
  }

  const setToken = (newToken) => {
    token.value = newToken
    if (newToken) {
      localStorage.setItem('token', newToken)
      console.log('Token salvo')
    }
  }

  const login = async (email, password) => {
    try {
      const response = await api.post('/Auth/login', { email, password })
      const { token: newToken, user: userData } = response.data

      setUser(userData)
      setToken(newToken)

      console.log('Login bem-sucedido')
      return response.data
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  }

  const register = async (email, password, fullName) => {
    try {
      const response = await api.post('/Auth/register', {
        email,
        password,
        fullName
      })

      const { token: newToken, user: userData } = response.data

      setUser(userData)
      setToken(newToken)

      console.log('Registro bem-sucedido')
      return response.data
    } catch (error) {
      console.error('Register error:', error)
      throw error
    }
  }

  const logout = async () => {
    try {
      user.value = null
      token.value = ''

      localStorage.removeItem('token')
      localStorage.removeItem('user')

      console.log('Logout realizado')
      return true
    } catch (error) {
      console.error('Logout error:', error)
      throw error
    }
  }

  loadUserFromStorage()

  return {
    user,
    token,
    isAuthenticated,
    setUser,
    setToken,
    login,
    register,
    logout,
    loadUserFromStorage
  }
})