<template>
  <div class="register-wrapper">
    <div class="register-card">
      <div class="card-header">
        <h2>BlueAgenda</h2>
        <p>Crie sua conta</p>
      </div>

      <div class="card-body">
        <div class="field">
          <label>Nome</label>
          <input
            v-model="form.fullName"
            type="text"
            placeholder="Seu nome"
            @keyup.enter="handleRegister"
          />
        </div>

        <div class="field">
          <label>Email</label>
          <input
            v-model="form.email"
            type="email"
            placeholder="email@com"
            @keyup.enter="handleRegister"
          />
        </div>

        <div class="field">
          <label>Senha</label>
          <input
            v-model="form.password"
            type="password"
            placeholder="Min 6 caracteres"
            @keyup.enter="handleRegister"
          />
        </div>

        <div class="field">
          <label>Confirmar</label>
          <input
            v-model="form.confirmPassword"
            type="password"
            placeholder="Confirmar senha"
            @keyup.enter="handleRegister"
          />
        </div>

        <button 
          @click="handleRegister" 
          :disabled="loading"
          class="btn-register"
        >
          {{ loading ? 'Criando...' : 'Criar' }}
        </button>

        <p v-if="error" class="error">{{ error }}</p>
      </div>

      <div class="card-footer">
        <p class="login-link">
          Tem conta? <RouterLink to="/login">Login</RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const router = useRouter()
const authStore = useAuthStore()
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
    await authStore.register(form.email, form.password, form.fullName)
    console.log('Usuário atual na store:', authStore.user)
    await router.push('/contacts')
  } catch (err) {
    error.value = err.response?.data?.message || 'Erro ao criar conta'
    console.error('Register error:', err)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
* {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.register-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  flex: 1;
  background: linear-gradient(135deg, #f5f5f5 0%, #e8eef5 100%);
  padding: 0.5rem;
  min-height: 0;
}

.register-card {
  width: 100%;
  max-width: 420px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  animation: slideUp 0.4s ease;
  display: flex;
  flex-direction: column;
  max-height: 100vh;
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.card-header {
  background: linear-gradient(135deg, #1e88e5 0%, #0d47a1 100%);
  color: white;
  padding: 1.2rem 1.2rem 1rem 1.2rem;
  text-align: center;
  flex-shrink: 0;
}

.card-header h2 {
  margin: 0 0 0.2rem 0;
  font-size: 1.6rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.card-header p {
  margin: 0;
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
}

.card-body {
  padding: 1.2rem;
  flex: 1;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.field {
  margin-bottom: 0.7rem;
  flex-shrink: 0;
}

label {
  display: block;
  margin-bottom: 0.25rem;
  font-weight: 600;
  color: #333;
  font-size: 0.8rem;
}

input {
  width: 100%;
  padding: 0.6rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.9rem;
  box-sizing: border-box;
  transition: all 0.3s ease;
}

input:focus {
  border-color: #1e88e5;
  outline: none;
  box-shadow: 0 0 0 3px rgba(30, 136, 229, 0.1);
}

.btn-register {
  width: 100%;
  padding: 0.65rem;
  background: linear-gradient(135deg, #1e88e5 0%, #0d47a1 100%);
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 0.9rem;
  cursor: pointer;
  margin-top: 0.6rem;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(13, 71, 161, 0.2);
  flex-shrink: 0;
}

.btn-register:hover:not(:disabled) {
  box-shadow: 0 4px 16px rgba(13, 71, 161, 0.3);
  transform: translateY(-1px);
}

.btn-register:active:not(:disabled) {
  transform: translateY(0);
}

.btn-register:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.error {
  color: #c62828;
  margin-top: 0.6rem;
  padding: 0.55rem;
  background-color: #ffebee;
  border-radius: 4px;
  font-size: 0.75rem;
  border-left: 4px solid #d32f2f;
  flex-shrink: 0;
}

.card-footer {
  padding: 0.8rem 1.2rem 1rem 1.2rem;
  border-top: 1px solid #eee;
  flex-shrink: 0;
}

.login-link {
  text-align: center;
  margin: 0;
  font-size: 0.75rem;
  color: #666;
}

.login-link a {
  color: #1e88e5;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
}

.login-link a:hover {
  color: #0d47a1;
  text-decoration: underline;
}

/* ========== MOBILE (até 480px) ========== */
@media (max-width: 480px) {
  .register-wrapper {
    padding: 0.5rem;
  }

  .register-card {
    max-width: 100%;
    max-height: 100vh;
  }

  .card-header {
    padding: 1rem 1rem 0.8rem 1rem;
  }

  .card-header h2 {
    font-size: 1.3rem;
    margin-bottom: 0.1rem;
  }

  .card-header p {
    font-size: 0.7rem;
  }

  .card-body {
    padding: 1rem;
  }

  .field {
    margin-bottom: 0.6rem;
  }

  label {
    font-size: 0.75rem;
    margin-bottom: 0.2rem;
  }

  input {
    padding: 0.55rem;
    font-size: 16px;
  }

  .btn-register {
    padding: 0.6rem;
    margin-top: 0.5rem;
    font-size: 0.85rem;
  }

  .error {
    font-size: 0.7rem;
    padding: 0.5rem;
    margin-top: 0.5rem;
  }

  .card-footer {
    padding: 0.7rem 1rem 0.8rem 1rem;
  }

  .login-link {
    font-size: 0.7rem;
  }
}

/* ========== TABLET (481px até 768px) ========== */
@media (min-width: 481px) and (max-width: 768px) {
  .register-wrapper {
    padding: 0.75rem;
  }

  .card-header {
    padding: 1.2rem;
  }

  .card-header h2 {
    font-size: 1.5rem;
  }

  .card-body {
    padding: 1.2rem;
  }

  .field {
    margin-bottom: 0.75rem;
  }

  label {
    font-size: 0.85rem;
  }

  .btn-register {
    margin-top: 0.6rem;
    font-size: 0.9rem;
  }

  .card-footer {
    padding: 0.9rem 1.2rem 1.2rem 1.2rem;
  }
}

/* ========== DESKTOP (acima de 769px) ========== */
@media (min-width: 769px) {
  .register-wrapper {
    padding: 1.5rem;
  }

  .register-card {
    max-width: 450px;
  }

  .card-header {
    padding: 1.5rem;
  }

  .card-header h2 {
    font-size: 1.8rem;
    margin-bottom: 0.3rem;
  }

  .card-header p {
    font-size: 0.9rem;
  }

  .card-body {
    padding: 1.5rem;
  }

  .field {
    margin-bottom: 1rem;
  }

  label {
    font-size: 0.9rem;
    margin-bottom: 0.35rem;
  }

  input {
    padding: 0.7rem;
    font-size: 1rem;
  }

  .btn-register {
    padding: 0.75rem;
    margin-top: 0.8rem;
    font-size: 0.95rem;
  }

  .error {
    font-size: 0.85rem;
    padding: 0.65rem;
    margin-top: 0.8rem;
  }

  .card-footer {
    padding: 1rem 1.5rem 1.5rem 1.5rem;
  }

  .login-link {
    font-size: 0.9rem;
  }
}
</style>