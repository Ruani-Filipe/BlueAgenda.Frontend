<template>
  <header class="header">
    <div class="header-content">
      <h1 class="logo">BlueAgenda</h1>
      <div class="user-section">
        <span class="user-name">{{ authStore.user?.name || 'Usuário' }}</span>
        <Button 
          label="Logout" 
          icon="pi pi-sign-out" 
          severity="secondary"
          @click="handleLogout"
        />
      </div>
    </div>
  </header>
</template>

<script setup>
import { useAuthStore } from '../stores/authStore'
import { useRouter } from 'vue-router'
import Button from 'primevue/button'

const authStore = useAuthStore()
const router = useRouter()

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>

<style scoped lang="scss">
.header {
  background: linear-gradient(135deg, #0066cc 0%, #0052a3 100%);
  color: white;
  padding: 1rem 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
}

.logo {
  font-size: 1.5rem;
  font-weight: bold;
  margin: 0;
}

.user-section {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-name {
  font-weight: 500;
}
</style>