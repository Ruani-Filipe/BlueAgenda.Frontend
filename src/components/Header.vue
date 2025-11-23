<template>
  <header v-if="!isAuthPage" class="header">
    <div class="header-left">
      <h1 class="logo">
        <!-- ✅ CLICK HANDLER DIRETO COM ROUTER -->
        <span @click="navigateToLogin" class="logo-link">BlueAgenda</span>
      </h1>
    </div>

    <div class="header-right">
      <div class="user-info">
        <span class="username">{{ userDisplay }}</span>
      </div>
      <button class="btn-logout" @click="handleLogout">
        Logout
      </button>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '../stores/authStore'
import { useRouter, useRoute } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()
const route = useRoute()

// VERIFICA SE ESTÁ EM PÁGINA DE AUTENTICAÇÃO
const isAuthPage = computed(() => {
  return route.path === '/login' || route.path === '/register'
})

const userDisplay = computed(() => {
  if (authStore.user?.name) {
    return `Usuário: ${authStore.user.name}`
  }
  return 'Usuário: Desconhecido'
})

// NAVEGA PARA LOGIN
const navigateToLogin = () => {
  console.log('Router object:', router)
  console.log('Current path:', route.path)
  console.log('Navegando para /login...')
  
  router.push('/login').then(() => {
    console.log('Navegação concluída!')
  }).catch((err) => {
    console.error('Erro na navegação:', err)
  })
}

const handleLogout = async () => {
  console.log('Fazendo logout...')
  await authStore.logout()
  
  router.push('/login').then(() => {
    console.log('Logout completo!')
  }).catch((err) => {
    console.error('Erro no logout:', err)
  })
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(135deg, #1e88e5 0%, #0d47a1 100%);
  color: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  flex-shrink: 0;
}

.header-left {
  display: flex;
  align-items: center;
}

.logo {
  margin: 0;
  font-weight: 700;
  letter-spacing: 1px;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.logo-link {
  color: white;
  text-decoration: none;
  transition: all 0.3s ease;
  display: inline-block;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  cursor: pointer;
}

.logo-link:hover {
  transform: scale(1.05);
  text-shadow: 0 2px 8px rgba(255, 255, 255, 0.3);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.user-info {
  display: flex;
  align-items: center;
}

.username {
  font-weight: 500;
  color: rgba(255, 255, 255, 0.95);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  white-space: nowrap;
}

.btn-logout {
  padding: 0.6rem 1.3rem;
  background-color: white;
  color: #0d47a1;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.btn-logout:hover {
  background-color: #0d47a1;
  color: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.btn-logout:active {
  transform: translateY(1px);
}

/* ========== MOBILE (até 480px) ========== */
@media (max-width: 480px) {
  .header {
    padding: 0.75rem 1rem;
    gap: 1rem;
  }

  .logo {
    font-size: 1.2rem;
  }

  .header-right {
    gap: 1rem;
  }

  .username {
    font-size: 0.75rem;
  }

  .btn-logout {
    padding: 0.5rem 1rem;
    font-size: 0.8rem;
  }
}

/* ========== TABLET (481px até 768px) ========== */
@media (min-width: 481px) and (max-width: 768px) {
  .header {
    padding: 0.875rem 1.5rem;
  }

  .logo {
    font-size: 1.4rem;
  }

  .username {
    font-size: 0.85rem;
  }

  .btn-logout {
    padding: 0.55rem 1.15rem;
    font-size: 0.85rem;
  }
}

/* ========== DESKTOP (acima de 769px) ========== */
@media (min-width: 769px) {
  .header {
    padding: 1rem 2rem;
  }

  .logo {
    font-size: 1.6rem;
  }

  .username {
    font-size: 0.95rem;
  }

  .btn-logout {
    padding: 0.6rem 1.3rem;
    font-size: 0.9rem;
  }
}
</style>