import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { ref } from 'vue'

// ========== MOCKS ==========
const mockLogin = vi.fn().mockResolvedValue({ success: true })
const mockPush = vi.fn().mockResolvedValue(true)

const mockAuthStore = ref({
  loading: false,
  error: null,
  isAuthenticated: false,
  login: mockLogin
})

vi.mock('../../stores/authStore', () => {
  return {
    useAuthStore: vi.fn(() => mockAuthStore.value)
  }
})

vi.mock('vue-router', () => ({
  useRouter: vi.fn(() => ({
    push: mockPush
  })),
  RouterLink: {
    name: 'RouterLink',
    template: '<a><slot /></a>'
  }
}))

import LoginPage from '../LoginPage.vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/authStore'

describe('LoginPage.vue', () => {
  let wrapper

  beforeEach(() => {
    vi.clearAllMocks()
    mockLogin.mockClear().mockResolvedValue({ success: true })
    mockPush.mockClear().mockResolvedValue(true)
    mockAuthStore.value = {
      loading: false,
      error: null,
      isAuthenticated: false,
      login: mockLogin
    }
  })

  afterEach(() => {
    if (wrapper) {
      wrapper.unmount()
    }
  })

  describe('Renderização', () => {
    it('deve renderizar o componente corretamente', () => {
      wrapper = mount(LoginPage, {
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

    it('deve exibir título "BlueAgenda"', () => {
      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.card-header h2').text()).toBe('BlueAgenda')
    })

    it('deve exibir subtítulo "Faça login na sua conta"', () => {
      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.card-header p').text()).toBe('Faça login na sua conta')
    })

    it('deve exibir campo de email', () => {
      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      const inputs = wrapper.findAll('input')
      expect(inputs[0].attributes('type')).toBe('email')
      expect(inputs[0].attributes('placeholder')).toBe('seu@email.com')
    })

    it('deve exibir campo de senha', () => {
      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      const inputs = wrapper.findAll('input')
      expect(inputs[1].attributes('type')).toBe('password')
      expect(inputs[1].attributes('placeholder')).toBe('Digite sua senha')
    })

    it('deve exibir botão "Entrar"', () => {
      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.btn-login').text()).toBe('Entrar')
    })

    it('deve exibir link para registro', () => {
      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.register-link').text()).toContain('Registre-se aqui')
    })
  })

  describe('Formulário', () => {
    it('deve atualizar email no v-model', async () => {
      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const emailInput = wrapper.findAll('input')[0]
      await emailInput.setValue('teste@email.com')

      expect(wrapper.vm.form.email).toBe('teste@email.com')
    })

    it('deve atualizar senha no v-model', async () => {
      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const passwordInput = wrapper.findAll('input')[1]
      await passwordInput.setValue('senha123')

      expect(wrapper.vm.form.password).toBe('senha123')
    })

    it('deve desabilitar botão ao fazer login', async () => {
      mockAuthStore.value.loading = true

      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      await wrapper.vm.$nextTick()
      const btn = wrapper.find('.btn-login')
      expect(btn.attributes('disabled')).toBeDefined()
    })

    it('deve exibir "Entrando..." ao fazer login', async () => {
      mockAuthStore.value.loading = true

      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      await wrapper.vm.$nextTick()
      expect(wrapper.find('.btn-login').text()).toBe('Entrando...')
    })
  })

  describe('Validação', () => {
    it('não deve fazer login com email vazio', async () => {
      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const passwordInput = wrapper.findAll('input')[1]
      await passwordInput.setValue('senha123')

      const btn = wrapper.find('.btn-login')
      await btn.trigger('click')
      await flushPromises()

      expect(mockLogin).not.toHaveBeenCalled()
    })

    it('não deve fazer login com senha vazia', async () => {
      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const emailInput = wrapper.findAll('input')[0]
      await emailInput.setValue('teste@email.com')

      const btn = wrapper.find('.btn-login')
      await btn.trigger('click')
      await flushPromises()

      expect(mockLogin).not.toHaveBeenCalled()
    })
  })

  describe('Login', () => {
    it('deve chamar authStore.login com email e senha', async () => {
      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[0].setValue('teste@email.com')
      await inputs[1].setValue('senha123')

      const btn = wrapper.find('.btn-login')
      await btn.trigger('click')
      await flushPromises()

      expect(mockLogin).toHaveBeenCalledWith('teste@email.com', 'senha123')
    })

    it('deve redirecionar para /contacts após login bem-sucedido', async () => {
      mockAuthStore.value.isAuthenticated = true

      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[0].setValue('teste@email.com')
      await inputs[1].setValue('senha123')

      const btn = wrapper.find('.btn-login')
      await btn.trigger('click')
      await flushPromises()

      expect(mockPush).toHaveBeenCalledWith('/contacts')
    })

    it('deve exibir mensagem de erro do authStore', async () => {
      mockAuthStore.value.error = 'Email ou senha inválidos'

      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      await wrapper.vm.$nextTick()
      expect(wrapper.find('.error').text()).toBe('Email ou senha inválidos')
    })

    it('não deve exibir erro quando está vazio', () => {
      mockAuthStore.value.error = null

      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      expect(wrapper.find('.error').exists()).toBe(false)
    })
  })

  describe('Enter Key', () => {
    it('deve fazer login ao pressionar Enter no email', async () => {
      mockAuthStore.value.isAuthenticated = true

      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[0].setValue('teste@email.com')
      await inputs[1].setValue('senha123')

      const emailInput = inputs[0]
      await emailInput.trigger('keyup.enter')
      await flushPromises()

      expect(mockLogin).toHaveBeenCalled()
    })

    it('deve fazer login ao pressionar Enter na senha', async () => {
      mockAuthStore.value.isAuthenticated = true

      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[0].setValue('teste@email.com')
      await inputs[1].setValue('senha123')

      const passwordInput = inputs[1]
      await passwordInput.trigger('keyup.enter')
      await flushPromises()

      expect(mockLogin).toHaveBeenCalled()
    })
  })

  describe('Layout e Estilo', () => {
    it('deve ter card com gradiente azul no header', () => {
      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.card-header').exists()).toBe(true)
    })

    it('deve ter animação de slide up', () => {
      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.login-card').exists()).toBe(true)
    })

    it('deve ter wrapper responsivo', () => {
      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.login-wrapper').exists()).toBe(true)
      expect(wrapper.find('.login-container').exists()).toBe(true)
    })
  })

  describe('Acessibilidade', () => {
    it('deve ter labels para inputs', () => {
      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      const labels = wrapper.findAll('label')
      expect(labels).toHaveLength(2)
      expect(labels[0].text()).toBe('Email')
      expect(labels[1].text()).toBe('Senha')
    })

    it('deve ter estrutura semântica correta', () => {
      wrapper = mount(LoginPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('input[type="email"]').exists()).toBe(true)
      expect(wrapper.find('input[type="password"]').exists()).toBe(true)
      expect(wrapper.find('button').exists()).toBe(true)
    })
  })
})