import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'

vi.mock('../../services/api', () => {
  return {
    default: {
      get: vi.fn(),
      post: vi.fn(),
      put: vi.fn(),
      delete: vi.fn()
    }
  }
})

vi.mock('../../stores/authStore', () => ({
  useAuthStore: () => ({
    isAuthenticated: true,
    user: { name: 'Test User' },
    logout: vi.fn()
  })
}))

vi.mock('vue-router', () => ({
  useRouter: () => ({
    push: vi.fn()
  })
}))

import ContactsPage from '../ContactsPage.vue'
import api from '../../services/api'

describe('ContactsPage.vue', () => {
  let wrapper

  const mockContacts = [
    {
      id: '1',
      name: 'João Silva',
      email: 'joao@example.com',
      phone: '(11) 99999-9999',
      createdAt: '2025-11-22T10:00:00'
    },
    {
      id: '2',
      name: 'Maria Santos',
      email: 'maria@example.com',
      phone: '(11) 88888-8888',
      createdAt: '2025-11-21T10:00:00'
    }
  ]

  beforeEach(() => {
    vi.clearAllMocks()
    api.get.mockResolvedValue({
      data: {
        data: mockContacts
      }
    })
  })

  afterEach(() => {
    if (wrapper) {
      wrapper.unmount()
    }
  })

  describe('Carregamento de Contatos', () => {
    it('deve renderizar o componente corretamente', async () => {
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })
      await flushPromises()
      expect(wrapper.exists()).toBe(true)
    })

    it('deve carregar contatos ao montar', async () => {
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })
      await flushPromises()

      expect(api.get).toHaveBeenCalledWith('/Contacts')
    })

    it('deve exibir lista de contatos após carregamento', async () => {
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })
      await flushPromises()

      const rows = wrapper.findAll('.contacts-table tbody tr')
      expect(rows.length).toBeGreaterThan(0)
    })

    it('deve exibir mensagem quando não há contatos', async () => {
      api.get.mockResolvedValue({ data: { data: [] } })
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })
      await flushPromises()

      expect(wrapper.find('.empty-state').exists()).toBe(true)
    })

    it('deve exibir erro ao falhar carregamento', async () => {
      api.get.mockRejectedValue(new Error('Erro na API'))
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })
      await flushPromises()

      expect(wrapper.vm.error).toBe('Falha ao carregar contatos')
    })
  })

  describe('Formatação de Data', () => {
    it('deve formatar data corretamente', async () => {
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })
      const formatted = wrapper.vm.formatDate('2025-11-22T10:00:00')
      expect(formatted).toBe('22/11/2025')
    })
  })

  describe('Dialog - Novo Contato', () => {
    it('deve abrir dialog ao clicar em "+ Novo Contato"', async () => {
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })
      await flushPromises()

      const btn = wrapper.find('.btn-primary')
      await btn.trigger('click')

      expect(wrapper.vm.showDialog).toBe(true)
    })

    it('deve fechar dialog ao clicar em Cancelar', async () => {
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })
      wrapper.vm.showDialog = true
      await wrapper.vm.$nextTick()

      const cancelBtn = wrapper.find('.btn-secondary')
      await cancelBtn.trigger('click')

      expect(wrapper.vm.showDialog).toBe(false)
    })

    it('deve limpar campos ao fechar dialog', () => {
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })
      wrapper.vm.newContact = { name: 'Test', email: 'test@test.com', phone: '123' }
      wrapper.vm.closeDialog()

      expect(wrapper.vm.newContact).toEqual({ name: '', email: '', phone: '' })
    })

    it('deve validar campos obrigatórios', async () => {
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })
      wrapper.vm.showDialog = true
      await wrapper.vm.$nextTick()

      await wrapper.vm.handleAddContact()

      expect(wrapper.vm.error).toBe('Preencha todos os campos')
    })
  })

  describe('Criar Novo Contato', () => {
    it('deve criar contato com dados válidos', async () => {
      api.post.mockResolvedValue({
        data: { id: '3', name: 'Novo', email: 'novo@test.com', phone: '999' }
      })
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })
      await flushPromises()

      wrapper.vm.newContact = {
        name: 'Novo Contato',
        email: 'novo@test.com',
        phone: '(11) 77777-7777'
      }

      await wrapper.vm.handleAddContact()
      await flushPromises()

      expect(api.post).toHaveBeenCalledWith('/Contacts', {
        name: 'Novo Contato',
        email: 'novo@test.com',
        phone: '(11) 77777-7777'
      })
    })

    it('deve fechar dialog após criar com sucesso', async () => {
      api.post.mockResolvedValue({ data: {} })
      api.get.mockResolvedValue({
        data: {
          data: mockContacts
        }
      })
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })
      await flushPromises()

      wrapper.vm.newContact = {
        name: 'Novo',
        email: 'novo@test.com',
        phone: '999'
      }
      wrapper.vm.showDialog = true
      await wrapper.vm.$nextTick()

      await wrapper.vm.handleAddContact()
      await flushPromises()

      expect(wrapper.vm.showDialog).toBe(false)
    })

    it('deve exibir erro ao falhar criação', async () => {
      api.post.mockRejectedValue({
        response: { data: { message: 'Email já existe' } }
      })
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })
      await flushPromises()

      wrapper.vm.newContact = {
        name: 'Novo',
        email: 'novo@test.com',
        phone: '999'
      }

      await wrapper.vm.handleAddContact()

      expect(wrapper.vm.error).toBe('Email já existe')
    })
  })

  describe('Editar Contato', () => {
    it('deve abrir dialog em modo edição', async () => {
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })
      const contact = {
        id: '1',
        name: 'João',
        email: 'joao@test.com',
        phone: '999'
      }

      wrapper.vm.openEditDialog(contact)
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.isEditMode).toBe(true)
      expect(wrapper.vm.showDialog).toBe(true)
    })

    it('deve preencher campos com dados do contato', () => {
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })
      const contact = {
        id: '1',
        name: 'João',
        email: 'joao@test.com',
        phone: '(11) 99999-9999'
      }

      wrapper.vm.openEditDialog(contact)

      expect(wrapper.vm.newContact.name).toBe('João')
      expect(wrapper.vm.newContact.email).toBe('joao@test.com')
    })

    it('deve atualizar contato com sucesso', async () => {
      api.put.mockResolvedValue({ data: {} })
      api.get.mockResolvedValue({
        data: {
          data: mockContacts
        }
      })
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })
      await flushPromises()

      wrapper.vm.editingContactId = '1'
      wrapper.vm.newContact = {
        name: 'João Atualizado',
        email: 'joao@test.com',
        phone: '999'
      }

      await wrapper.vm.updateContact()
      await flushPromises()

      expect(api.put).toHaveBeenCalledWith('/Contacts/1', {
        name: 'João Atualizado',
        email: 'joao@test.com',
        phone: '999'
      })
    })
  })

  describe('Deletar Contato', () => {
    it('deve abrir modal de confirmação', async () => {
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })
      await flushPromises()

      wrapper.vm.openDeleteConfirmation('1')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.showDeleteConfirmation).toBe(true)
    })

    it('deve deletar contato ao confirmar', async () => {
      api.delete.mockResolvedValue({ data: {} })
      api.get.mockResolvedValue({
        data: {
          data: mockContacts
        }
      })
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })
      await flushPromises()

      wrapper.vm.contactToDelete = '1'
      await wrapper.vm.confirmDelete()
      await flushPromises()

      expect(api.delete).toHaveBeenCalledWith('/Contacts/1')
    })

    it('deve fechar modal após deletar com sucesso', async () => {
      api.delete.mockResolvedValue({ data: {} })
      api.get.mockResolvedValue({
        data: {
          data: mockContacts
        }
      })
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })
      await flushPromises()

      wrapper.vm.showDeleteConfirmation = true
      wrapper.vm.contactToDelete = '1'

      await wrapper.vm.confirmDelete()
      await flushPromises()

      expect(wrapper.vm.showDeleteConfirmation).toBe(false)
    })
  })

  describe('Estado do Componente', () => {
    it('deve inicializar com estado correto', () => {
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })

      expect(wrapper.vm.contacts).toEqual([])
      expect(wrapper.vm.showDialog).toBe(false)
      expect(wrapper.vm.showDeleteConfirmation).toBe(false)
      expect(wrapper.vm.isEditMode).toBe(false)
    })

    it('deve exibir tabela corretamente', async () => {
      wrapper = mount(ContactsPage, {
        global: {
          stubs: ['Header', 'Footer']
        }
      })
      await flushPromises()

      const table = wrapper.find('.contacts-table')
      expect(table.exists()).toBe(true)
    })
  })
})