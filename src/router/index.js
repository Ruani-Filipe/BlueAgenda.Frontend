import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

import LoginPage from '../pages/LoginPage.vue'
import RegisterPage from '../pages/RegisterPage.vue'
import ContactsPage from '../pages/ContactsPage.vue'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: LoginPage,
    meta: { requiresAuth: false }
  },
  {
    path: '/register',
    name: 'Register',
    component: RegisterPage,
    meta: { requiresAuth: false }
  },
  {
    path: '/contacts',
    name: 'Contacts',
    component: ContactsPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/',
    redirect: '/contacts'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  if ((to.path === '/login' || to.path === '/register') && authStore.isAuthenticated) {
    next()
    return
  }

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    console.warn('[Router] Redirecionando para login: não autenticado')
    next('/login')
    return
  }

  next()
})

export default router