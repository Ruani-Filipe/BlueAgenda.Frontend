<template>
  <div class="app-container">
    <Header v-if="isAuthenticated" />
    <main class="main-content">
      <RouterView />
    </main>
    <Footer v-if="isAuthenticated" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from './stores/authStore'
import { RouterView } from 'vue-router'
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'

const authStore = useAuthStore()
const isAuthenticated = computed(() => authStore.isAuthenticated)
</script>

<style scoped lang="scss">
.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: #f0f4f8;
}

.main-content {
  flex: 1;
  padding: 2rem;
}
</style>