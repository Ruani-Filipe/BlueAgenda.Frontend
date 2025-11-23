<template>
  <div class="login-wrapper">
    <div class="login-container">
      <div class="login-card">
        <div class="card-header">
          <h2>BlueAgenda</h2>
          <p>Faça login na sua conta</p>
        </div>

        <div class="card-body">
          <div class="field">
            <label>Email</label>
            <input
              v-model="form.email"
              type="email"
              placeholder="seu@email.com"
              @keyup.enter="handleLogin"
            />
          </div>

          <div class="field">
            <label>Senha</label>
            <input
              v-model="form.password"
              type="password"
              placeholder="Digite sua senha"
              @keyup.enter="handleLogin"
            />
          </div>

          <button 
            @click="handleLogin" 
            :disabled="authStore.loading"
            class="btn-login"
          >
            {{ authStore.loading ? 'Entrando...' : 'Entrar' }}
          </button>

          <p v-if="authStore.error" class="error">
            {{ authStore.error }}
          </p>
        </div>

        <div class="card-footer">
          <p class="register-link">
            Não tem conta? <RouterLink to="/register">Registre-se aqui</RouterLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useAuthStore } from '../stores/authStore'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const form = reactive({
  email: '',
  password: ''
})

const handleLogin = async () => {
  if (!form.email || !form.password) {
    console.warn('Preencha email e senha')
    return
  }

  console.log('Login enviando:', form)
  try {
    await authStore.login(form.email, form.password)
    if (authStore.isAuthenticated) {
      console.log('Login bem-sucedido!')
      router.push('/contacts')
    }
  } catch (err) {
    console.error('Login failed:', err)
  }
}
</script>

<style scoped>
* {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

/* ✅ WRAPPER: Ocupa a altura do main-content */
.login-wrapper {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  background: linear-gradient(135deg, #f5f5f5 0%, #e8eef5 100%);
}

/* ✅ CONTAINER: Centraliza mas não expande */
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  flex: 1;
  padding: 1rem;
  min-height: 0;
}

.login-card {
  width: 100%;
  max-width: 450px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  animation: slideUp 0.4s ease;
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
  padding: 2rem;
  text-align: center;
}

.card-header h2 {
  margin: 0 0 0.5rem 0;
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: 1px;
}

.card-header p {
  margin: 0;
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
}

.card-body {
  padding: 2rem;
}

.field {
  margin-bottom: 1.5rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #333;
  font-size: 0.95rem;
}

input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  box-sizing: border-box;
  transition: all 0.3s ease;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

input:focus {
  border-color: #1e88e5;
  outline: none;
  box-shadow: 0 0 0 3px rgba(30, 136, 229, 0.1);
}

.btn-login {
  width: 100%;
  padding: 0.85rem;
  background: linear-gradient(135deg, #1e88e5 0%, #0d47a1 100%);
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  margin-top: 1.5rem;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(13, 71, 161, 0.2);
}

.btn-login:hover:not(:disabled) {
  box-shadow: 0 4px 16px rgba(13, 71, 161, 0.3);
  transform: translateY(-2px);
}

.btn-login:active:not(:disabled) {
  transform: translateY(0);
}

.btn-login:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.error {
  color: #c62828;
  margin-top: 1rem;
  padding: 0.75rem;
  background-color: #ffebee;
  border-radius: 4px;
  font-size: 0.9rem;
  border-left: 4px solid #d32f2f;
}

.card-footer {
  padding: 0 2rem 2rem 2rem;
  border-top: 1px solid #eee;
  margin-top: 1.5rem;
}

.register-link {
  text-align: center;
  margin: 0;
  font-size: 0.95rem;
  color: #666;
}

.register-link a {
  color: #1e88e5;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
}

.register-link a:hover {
  color: #0d47a1;
  text-decoration: underline;
}

/* ========== MOBILE (até 480px) ========== */
@media (max-width: 480px) {
  .login-container {
    padding: 1rem;
  }

  .login-card {
    max-width: 100%;
  }

  .card-header {
    padding: 1.5rem 1rem;
  }

  .card-header h2 {
    font-size: 1.5rem;
  }

  .card-header p {
    font-size: 0.85rem;
  }

  .card-body {
    padding: 1.5rem;
  }

  .card-footer {
    padding: 1.5rem 1.5rem 1.5rem 1.5rem;
    margin-top: 1rem;
  }

  .field {
    margin-bottom: 1.25rem;
  }

  input {
    padding: 0.7rem;
    font-size: 16px;
  }

  .btn-login {
    padding: 0.75rem;
    margin-top: 1rem;
    font-size: 0.95rem;
  }

  label {
    font-size: 0.9rem;
  }

  .register-link {
    font-size: 0.85rem;
  }
}

/* ========== TABLET (481px até 768px) ========== */
@media (min-width: 481px) and (max-width: 768px) {
  .login-container {
    padding: 1.5rem;
  }

  .card-header {
    padding: 1.75rem;
  }

  .card-header h2 {
    font-size: 1.75rem;
  }

  .card-body {
    padding: 1.75rem;
  }

  .card-footer {
    padding: 1.75rem;
  }
}

/* ========== DESKTOP (acima de 769px) ========== */
@media (min-width: 769px) {
  .login-container {
    padding: 2rem;
  }

  .card-header {
    padding: 2rem;
  }

  .card-header h2 {
    font-size: 2rem;
  }

  .card-body {
    padding: 2rem;
  }

  .card-footer {
    padding: 0 2rem 2rem 2rem;
  }
}
</style>