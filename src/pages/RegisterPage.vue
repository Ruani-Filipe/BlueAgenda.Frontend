<template>
  <div class="register-container">
    <div class="register-card">
      <h2>Criar Conta</h2>

      <div class="field">
        <label>Nome Completo</label>
        <input
          v-model="form.fullName"
          type="text"
          placeholder="Seu nome completo"
        />
      </div>

      <div class="field">
        <label>Email</label>
        <input
          v-model="form.email"
          type="email"
          placeholder="seu@email.com"
        />
      </div>

      <div class="field">
        <label>Senha</label>
        <input
          v-model="form.password"
          type="password"
          placeholder="Digite sua senha"
        />
      </div>

      <div class="field">
        <label>Confirmar Senha</label>
        <input
          v-model="form.confirmPassword"
          type="password"
          placeholder="Confirme sua senha"
        />
      </div>

      <button @click="handleRegister" :disabled="loading">
        {{ loading ? 'Criando Conta...' : 'Criar Conta' }}
      </button>

      <p v-if="error" class="error">
        {{ error }}
      </p>

      <p class="login-link">
        Já tem conta? <RouterLink to="/login">Faça login</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import api from '../services/api'
import { useRouter } from 'vue-router'

const router = useRouter()
const loading = ref(false)
const error = ref(null)

const form = reactive({
  fullName: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const handleRegister = async () => {
  error.value = null

  // Validações
  if (!form.fullName || !form.email || !form.password || !form.confirmPassword) {
    error.value = 'Preencha todos os campos'
    return
  }

  if (form.password !== form.confirmPassword) {
    error.value = 'As senhas não coincidem'
    return
  }

  if (form.password.length < 6) {
    error.value = 'A senha deve ter pelo menos 6 caracteres'
    return
  }

  loading.value = true
  try {
    const response = await api.post('/Auth/register', {
      email: form.email,
      password: form.password,
      fullName: form.fullName
    })

    console.log('Registro bem-sucedido:', response.data)
    
    // Redireciona para login
    router.push('/login')
  } catch (err) {
    error.value = err.response?.data?.message || 'Erro ao criar conta'
    console.error('Register error:', err)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 2rem;
  background-color: #f5f5f5;
}

.register-card {
  width: 100%;
  max-width: 400px;
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

h2 {
  text-align: center;
  margin-bottom: 2rem;
  color: #333;
}

.field {
  margin-bottom: 1.5rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #333;
}

input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  box-sizing: border-box;
}

input:focus {
  border-color: #0066cc;
  outline: none;
  box-shadow: 0 0 0 2px rgba(0, 102, 204, 0.1);
}

button {
  width: 100%;
  padding: 0.75rem;
  background-color: #0066cc;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  margin-top: 1rem;
  font-weight: 500;
  transition: background-color 0.3s;
}

button:hover:not(:disabled) {
  background-color: #0052a3;
}

button:disabled {
  background-color: #999;
  cursor: not-allowed;
}

button:active:not(:disabled) {
  transform: scale(0.98);
}

.error {
  color: #d32f2f;
  margin-top: 1rem;
  padding: 0.75rem;
  background-color: #ffebee;
  border-radius: 4px;
  font-size: 0.9rem;
}

.login-link {
  text-align: center;
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid #eee;
}

.login-link a {
  color: #0066cc;
  text-decoration: none;
  font-weight: 500;
}

.login-link a:hover {
  text-decoration: underline;
}
</style>