<template>
  <div class="app-container">
    <Header />
    <main class="main-content">
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
</script>

<style scoped>
.app-container {
  display: grid;
  grid-template-rows: auto 1fr auto;
  height: 100vh;
  width: 100%;
  gap: 0;
}

.main-content {
  overflow-y: auto;
  padding: 1.5rem;
  background-color: #f5f5f5;
  min-height: 0;
}

@media (max-width: 480px) {
  .main-content {
    padding: 1rem;
  }
}

@media (min-width: 481px) and (max-width: 768px) {
  .main-content {
    padding: 1.25rem;
  }
}

@media (min-width: 769px) {
  .main-content {
    padding: 2rem;
  }
}
</style>