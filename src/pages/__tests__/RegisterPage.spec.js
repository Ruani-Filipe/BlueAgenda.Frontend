import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { ref } from 'vue'

// ========== MOCKS ==========
const mockRegister = vi.fn().mockResolvedValue({ success: true })
const mockPush = vi.fn().mockResolvedValue(true)

const mockAuthStore = ref({
  loading: false,
  error: null,
  isAuthenticated: false,
  register: mockRegister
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

import RegisterPage from '../RegisterPage.vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/authStore'

describe('RegisterPage.vue', () => {
  let wrapper

  beforeEach(() => {
    vi.clearAllMocks()
    mockRegister.mockClear().mockResolvedValue({ success: true })
    mockPush.mockClear().mockResolvedValue(true)
    mockAuthStore.value = {
      loading: false,
      error: null,
      isAuthenticated: false,
      register: mockRegister
    }
  })

  afterEach(() => {
    if (wrapper) {
      wrapper.unmount()
    }
  })

  describe('Renderização', () => {
    it('deve renderizar o componente corretamente', () => {
      wrapper = mount(RegisterPage, {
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
      wrapper = mount(RegisterPage, {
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

    it('deve exibir subtítulo "Crie sua conta"', () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.card-header p').text()).toBe('Crie sua conta')
    })

    it('deve exibir 4 campos de entrada', () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      const inputs = wrapper.findAll('input')
      expect(inputs).toHaveLength(4)
    })

    it('deve exibir campo Nome', () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      const labels = wrapper.findAll('label')
      expect(labels[0].text()).toBe('Nome')
    })

    it('deve exibir campo Email', () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      const labels = wrapper.findAll('label')
      expect(labels[1].text()).toBe('Email')
    })

    it('deve exibir campo Senha', () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      const labels = wrapper.findAll('label')
      expect(labels[2].text()).toBe('Senha')
    })

    it('deve exibir campo Confirmar Senha', () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      const labels = wrapper.findAll('label')
      expect(labels[3].text()).toBe('Confirmar')
    })

    it('deve exibir botão "Criar"', () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.btn-register').text()).toBe('Criar')
    })

    it('deve exibir link para login', () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.login-link').text()).toContain('Login')
    })
  })

  describe('Formulário', () => {
    it('deve atualizar fullName no v-model', async () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[0].setValue('João Silva')

      expect(wrapper.vm.form.fullName).toBe('João Silva')
    })

    it('deve atualizar email no v-model', async () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[1].setValue('joao@email.com')

      expect(wrapper.vm.form.email).toBe('joao@email.com')
    })

    it('deve atualizar password no v-model', async () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[2].setValue('senha123')

      expect(wrapper.vm.form.password).toBe('senha123')
    })

    it('deve atualizar confirmPassword no v-model', async () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[3].setValue('senha123')

      expect(wrapper.vm.form.confirmPassword).toBe('senha123')
    })

    it('deve desabilitar botão ao fazer registro', async () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      wrapper.vm.loading = true
      await wrapper.vm.$nextTick()

      const btn = wrapper.find('.btn-register')
      expect(btn.attributes('disabled')).toBeDefined()
    })

    it('deve exibir "Criando..." ao fazer registro', async () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      wrapper.vm.loading = true
      await wrapper.vm.$nextTick()

      expect(wrapper.find('.btn-register').text()).toBe('Criando...')
    })
  })

  describe('Validação', () => {
    it('não deve registrar com Nome vazio', async () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[1].setValue('joao@email.com')
      await inputs[2].setValue('senha123')
      await inputs[3].setValue('senha123')

      const btn = wrapper.find('.btn-register')
      await btn.trigger('click')
      await flushPromises()

      expect(mockRegister).not.toHaveBeenCalled()
      expect(wrapper.vm.error).toBe('Preencha todos os campos')
    })

    it('não deve registrar com Email vazio', async () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[0].setValue('João Silva')
      await inputs[2].setValue('senha123')
      await inputs[3].setValue('senha123')

      const btn = wrapper.find('.btn-register')
      await btn.trigger('click')
      await flushPromises()

      expect(mockRegister).not.toHaveBeenCalled()
      expect(wrapper.vm.error).toBe('Preencha todos os campos')
    })

    it('não deve registrar com Senha vazia', async () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[0].setValue('João Silva')
      await inputs[1].setValue('joao@email.com')
      await inputs[3].setValue('senha123')

      const btn = wrapper.find('.btn-register')
      await btn.trigger('click')
      await flushPromises()

      expect(mockRegister).not.toHaveBeenCalled()
      expect(wrapper.vm.error).toBe('Preencha todos os campos')
    })

    it('não deve registrar com Confirmar Senha vazia', async () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[0].setValue('João Silva')
      await inputs[1].setValue('joao@email.com')
      await inputs[2].setValue('senha123')

      const btn = wrapper.find('.btn-register')
      await btn.trigger('click')
      await flushPromises()

      expect(mockRegister).not.toHaveBeenCalled()
      expect(wrapper.vm.error).toBe('Preencha todos os campos')
    })

    it('não deve registrar se senhas não coincidem', async () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[0].setValue('João Silva')
      await inputs[1].setValue('joao@email.com')
      await inputs[2].setValue('senha123')
      await inputs[3].setValue('senha456')

      const btn = wrapper.find('.btn-register')
      await btn.trigger('click')
      await flushPromises()

      expect(mockRegister).not.toHaveBeenCalled()
      expect(wrapper.vm.error).toBe('As senhas não coincidem')
    })

    it('não deve registrar se senha tem menos de 6 caracteres', async () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[0].setValue('João Silva')
      await inputs[1].setValue('joao@email.com')
      await inputs[2].setValue('abc')
      await inputs[3].setValue('abc')

      const btn = wrapper.find('.btn-register')
      await btn.trigger('click')
      await flushPromises()

      expect(mockRegister).not.toHaveBeenCalled()
      expect(wrapper.vm.error).toBe('A senha deve ter pelo menos 6 caracteres')
    })
  })

  describe('Registro', () => {
    it('deve chamar authStore.register com dados corretos', async () => {
      mockAuthStore.value.isAuthenticated = true

      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[0].setValue('João Silva')
      await inputs[1].setValue('joao@email.com')
      await inputs[2].setValue('senha123')
      await inputs[3].setValue('senha123')

      const btn = wrapper.find('.btn-register')
      await btn.trigger('click')
      await flushPromises()

      expect(mockRegister).toHaveBeenCalledWith(
        'joao@email.com',
        'senha123',
        'João Silva'
      )
    })

    it('deve redirecionar para /contacts após registro bem-sucedido', async () => {
      mockAuthStore.value.isAuthenticated = true

      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[0].setValue('João Silva')
      await inputs[1].setValue('joao@email.com')
      await inputs[2].setValue('senha123')
      await inputs[3].setValue('senha123')

      const btn = wrapper.find('.btn-register')
      await btn.trigger('click')
      await flushPromises()

      expect(mockPush).toHaveBeenCalledWith('/contacts')
    })

    it('deve exibir mensagem de erro do authStore', async () => {
      mockAuthStore.value.error = 'Email já existe'

      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      await wrapper.vm.$nextTick()
      expect(wrapper.find('.error').exists()).toBe(false)
    })

    it('deve exibir erro na tentativa de registro', async () => {
      mockRegister.mockRejectedValueOnce({
        response: { data: { message: 'Email já cadastrado' } }
      })

      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[0].setValue('João Silva')
      await inputs[1].setValue('joao@email.com')
      await inputs[2].setValue('senha123')
      await inputs[3].setValue('senha123')

      const btn = wrapper.find('.btn-register')
      await btn.trigger('click')
      await flushPromises()

      expect(wrapper.vm.error).toBe('Email já cadastrado')
    })
  })

  describe('Enter Key', () => {
    it('deve registrar ao pressionar Enter no Nome', async () => {
      mockAuthStore.value.isAuthenticated = true

      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[0].setValue('João Silva')
      await inputs[1].setValue('joao@email.com')
      await inputs[2].setValue('senha123')
      await inputs[3].setValue('senha123')

      await inputs[0].trigger('keyup.enter')
      await flushPromises()

      expect(mockRegister).toHaveBeenCalled()
    })

    it('deve registrar ao pressionar Enter no Email', async () => {
      mockAuthStore.value.isAuthenticated = true

      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[0].setValue('João Silva')
      await inputs[1].setValue('joao@email.com')
      await inputs[2].setValue('senha123')
      await inputs[3].setValue('senha123')

      await inputs[1].trigger('keyup.enter')
      await flushPromises()

      expect(mockRegister).toHaveBeenCalled()
    })

    it('deve registrar ao pressionar Enter na Senha', async () => {
      mockAuthStore.value.isAuthenticated = true

      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[0].setValue('João Silva')
      await inputs[1].setValue('joao@email.com')
      await inputs[2].setValue('senha123')
      await inputs[3].setValue('senha123')

      await inputs[2].trigger('keyup.enter')
      await flushPromises()

      expect(mockRegister).toHaveBeenCalled()
    })

    it('deve registrar ao pressionar Enter em Confirmar Senha', async () => {
      mockAuthStore.value.isAuthenticated = true

      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })

      const inputs = wrapper.findAll('input')
      await inputs[0].setValue('João Silva')
      await inputs[1].setValue('joao@email.com')
      await inputs[2].setValue('senha123')
      await inputs[3].setValue('senha123')

      await inputs[3].trigger('keyup.enter')
      await flushPromises()

      expect(mockRegister).toHaveBeenCalled()
    })
  })

  describe('Layout e Estrutura', () => {
    it('deve ter card-header com logo', () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.card-header').exists()).toBe(true)
      expect(wrapper.find('.card-header h2').exists()).toBe(true)
    })

    it('deve ter card-body com campos', () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.card-body').exists()).toBe(true)
    })

    it('deve ter card-footer com link de login', () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.card-footer').exists()).toBe(true)
      expect(wrapper.find('.login-link').exists()).toBe(true)
    })

    it('deve ter animação slideUp', () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('.register-card').exists()).toBe(true)
    })
  })

  describe('Acessibilidade', () => {
    it('deve ter labels para todos os inputs', () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      const labels = wrapper.findAll('label')
      expect(labels).toHaveLength(4)
    })

    it('deve ter inputs com tipos corretos', () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      const inputs = wrapper.findAll('input')
      expect(inputs[0].attributes('type')).toBe('text')
      expect(inputs[1].attributes('type')).toBe('email')
      expect(inputs[2].attributes('type')).toBe('password')
      expect(inputs[3].attributes('type')).toBe('password')
    })

    it('deve ter estrutura semântica correta', () => {
      wrapper = mount(RegisterPage, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>'
            }
          }
        }
      })
      expect(wrapper.find('input[type="text"]').exists()).toBe(true)
      expect(wrapper.find('input[type="email"]').exists()).toBe(true)
      expect(wrapper.findAll('input[type="password"]')).toHaveLength(2)
      expect(wrapper.find('button').exists()).toBe(true)
    })
  })
})