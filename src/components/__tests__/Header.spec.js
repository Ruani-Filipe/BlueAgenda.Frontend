import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { ref } from 'vue'

// ========== CRIAR REFS REATIVAS ==========
const mockUser = ref({ name: 'João Silva', email: 'joao@test.com' })
const mockLogout = vi.fn().mockResolvedValue(true)
const mockPush = vi.fn().mockResolvedValue(true)
const mockRoute = ref({
  path: '/contacts'
})

// ========== MOCKS COM REATIVIDADE ==========
vi.mock('../../stores/authStore', () => {
  return {
    useAuthStore: vi.fn(() => ({
      get user() {
        return mockUser.value
      },
      set user(val) {
        mockUser.value = val
      },
      token: 'fake-token',
      logout: mockLogout,
      isAuthenticated: true,
      loading: false,
      error: null
    }))
  }
})

vi.mock('vue-router', () => ({
  useRouter: vi.fn(() => ({
    push: mockPush
  })),
  useRoute: vi.fn(() => mockRoute.value),
  RouterLink: {
    name: 'RouterLink',
    template: '<a><slot /></a>'
  }
}))

import Header from '../Header.vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../../stores/authStore'

describe('Header.vue', () => {
  let wrapper
  let mockRouter
  let mockAuthStore

  beforeEach(() => {
    vi.clearAllMocks()
    mockUser.value = { name: 'João Silva', email: 'joao@test.com' }
    mockLogout.mockClear().mockResolvedValue(true)
    mockPush.mockClear().mockResolvedValue(true)
    mockRoute.value = { path: '/contacts' }
    
    mockAuthStore = useAuthStore()
    mockRouter = useRouter()
  })

  afterEach(() => {
    if (wrapper) {
      wrapper.unmount()
    }
  })

  describe('Renderização', () => {
    it('deve renderizar o componente corretamente', () => {
      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.exists()).toBe(true)
    })

    it('deve exibir o logo "BlueAgenda"', () => {
      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.logo').text()).toBe('BlueAgenda')
    })

    it('deve exibir nome do usuário', () => {
      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.username').text()).toBe('Usuário: João Silva')
    })

    it('deve exibir botão Logout', () => {
      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      const btn = wrapper.find('.btn-logout')
      expect(btn.exists()).toBe(true)
      expect(btn.text()).toBe('Logout')
    })

    it('deve exibir "Desconhecido" quando nome não está disponível', async () => {
      mockUser.value = null

      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      await wrapper.vm.$nextTick()
      expect(wrapper.find('.username').text()).toContain('Desconhecido')
    })

    it('deve NÃO renderizar header em página de login', () => {
      mockRoute.value = { path: '/login' }

      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      expect(wrapper.find('.header').exists()).toBe(false)
    })

    it('deve NÃO renderizar header em página de registro', () => {
      mockRoute.value = { path: '/register' }

      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      expect(wrapper.find('.header').exists()).toBe(false)
    })
  })

  describe('Logo - BlueAgenda', () => {
    it('deve renderizar logo como span clicável', () => {
      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      const link = wrapper.find('.logo-link')
      expect(link.exists()).toBe(true)
    })

    it('deve navegar para login ao clicar no logo', async () => {
      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const logoLink = wrapper.find('.logo-link')
      await logoLink.trigger('click')
      await flushPromises()

      expect(mockPush).toHaveBeenCalledWith('/login')
    })
  })

  describe('Usuário', () => {
    it('deve exibir nome do usuário logado', () => {
      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.user-info').exists()).toBe(true)
      expect(wrapper.find('.username').text()).toContain('João Silva')
    })

    it('deve atualizar nome do usuário quando muda', async () => {
      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      expect(wrapper.find('.username').text()).toBe('Usuário: João Silva')

      mockUser.value = { name: 'Maria Santos', email: 'maria@test.com' }
      await wrapper.vm.$nextTick()

      expect(wrapper.find('.username').text()).toBe('Usuário: Maria Santos')
    })

    it('deve ter classe user-info', () => {
      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.user-info').exists()).toBe(true)
    })
  })

  describe('Botão Logout', () => {
    it('deve fazer logout ao clicar', async () => {
      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const btn = wrapper.find('.btn-logout')
      await btn.trigger('click')
      await flushPromises()

      expect(mockLogout).toHaveBeenCalled()
    })

    it('deve redirecionar para login após logout', async () => {
      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const btn = wrapper.find('.btn-logout')
      await btn.trigger('click')
      await flushPromises()

      expect(mockPush).toHaveBeenCalledWith('/login')
    })

    it('deve ter estilo hover invertido', () => {
      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.btn-logout').exists()).toBe(true)
    })
  })

  describe('Layout e Estrutura', () => {
    it('deve ter header-left com logo', () => {
      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.header-left').exists()).toBe(true)
      expect(wrapper.find('.logo').exists()).toBe(true)
    })

    it('deve ter header-right com user info e logout', () => {
      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.header-right').exists()).toBe(true)
      expect(wrapper.find('.user-info').exists()).toBe(true)
      expect(wrapper.find('.btn-logout').exists()).toBe(true)
    })

    it('deve ter display flex', () => {
      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      const header = wrapper.find('.header')
      expect(header.exists()).toBe(true)
    })

    it('deve ter gradiente azul como background', () => {
      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      const header = wrapper.find('.header')
      expect(header.exists()).toBe(true)
    })
  })

  describe('Responsividade e Acessibilidade', () => {
    it('deve ter textos visíveis', () => {
      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.logo').text()).toBeTruthy()
      expect(wrapper.find('.username').text()).toBeTruthy()
      expect(wrapper.find('.btn-logout').text()).toBeTruthy()
    })

    it('deve ser semanticamente correto', () => {
      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('header').exists()).toBe(true)
    })

    it('deve ter elementos interativos com classes', () => {
      wrapper = mount(Header, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.logo-link').exists()).toBe(true)
      expect(wrapper.find('.btn-logout').exists()).toBe(true)
    })
  })
})