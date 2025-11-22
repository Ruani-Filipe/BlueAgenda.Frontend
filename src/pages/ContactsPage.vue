<template>
  <div class="contacts-container">
    <div class="page-header">
      <h1>Meus Contatos</h1>
      <button class="btn-primary" @click="openNewContactDialog">
        + Novo Contato
      </button>
    </div>

    <div v-if="loading" class="loading">
      Carregando contatos...
    </div>

    <div v-else-if="contacts.length === 0" class="empty-state">
      <p>Nenhum contato encontrado</p>
    </div>

    <table v-else class="contacts-table">
      <thead>
        <tr>
          <th>Nome</th>
          <th>Email</th>
          <th>Telefone</th>
          <th>Data de Criação</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="contact in contacts" :key="contact.id">
          <td>{{ contact.name }}</td>
          <td>{{ contact.email }}</td>
          <td>{{ contact.phone }}</td>
          <td>{{ formatDate(contact.createdAt) }}</td>
          <td class="actions">
            <button 
              class="btn-edit"
              @click="openEditDialog(contact)"
            >
              Editar
            </button>
            <button 
              class="btn-danger"
              @click="deleteContact(contact.id)"
            >
              Deletar
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Dialog para novo/editar contato -->
    <div v-if="showDialog" class="dialog-overlay">
      <div class="dialog-card">
        <h2>{{ isEditMode ? 'Editar Contato' : 'Novo Contato' }}</h2>

        <div class="field">
          <label>Nome</label>
          <input
            v-model="newContact.name"
            type="text"
            placeholder="Nome do contato"
          />
        </div>

        <div class="field">
          <label>Email</label>
          <input
            v-model="newContact.email"
            type="email"
            placeholder="email@example.com"
          />
        </div>

        <div class="field">
          <label>Telefone</label>
          <input
            v-model="newContact.phone"
            type="text"
            placeholder="(11) 99999-9999"
          />
        </div>

        <div class="dialog-footer">
          <button 
            class="btn-secondary"
            @click="closeDialog"
          >
            Cancelar
          </button>
          <button 
            class="btn-primary"
            @click="isEditMode ? updateContact() : handleAddContact()"
            :disabled="savingContact"
          >
            {{ savingContact ? 'Salvando...' : (isEditMode ? 'Atualizar' : 'Salvar') }}
          </button>
        </div>

        <p v-if="error" class="error">
          {{ error }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'
import { useAuthStore } from '../stores/authStore'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const contacts = ref([])
const loading = ref(false)
const showDialog = ref(false)
const savingContact = ref(false)
const error = ref(null)
const isEditMode = ref(false)
const editingContactId = ref(null)

const newContact = ref({
  name: '',
  email: '',
  phone: ''
})

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('pt-BR')
}

const fetchContacts = async () => {
  loading.value = true
  error.value = null
  try {
    const response = await api.get('/Contacts')
    contacts.value = response.data.data
    console.log('Contatos carregados:', contacts.value)
  } catch (err) {
    error.value = 'Falha ao carregar contatos'
    console.error('Fetch contacts error:', err)
  } finally {
    loading.value = false
  }
}

const openNewContactDialog = () => {
  isEditMode.value = false
  editingContactId.value = null
  newContact.value = { name: '', email: '', phone: '' }
  error.value = null
  showDialog.value = true
}

const openEditDialog = (contact) => {
  isEditMode.value = true
  editingContactId.value = contact.id
  newContact.value = {
    name: contact.name,
    email: contact.email,
    phone: contact.phone
  }
  error.value = null
  showDialog.value = true
}

const closeDialog = () => {
  showDialog.value = false
  newContact.value = { name: '', email: '', phone: '' }
  error.value = null
}

const handleAddContact = async () => {
  if (!newContact.value.name || !newContact.value.email || !newContact.value.phone) {
    error.value = 'Preencha todos os campos'
    return
  }

  savingContact.value = true
  error.value = null
  try {
    const response = await api.post('/Contacts', newContact.value)
    console.log('Contato criado:', response.data)
    
    closeDialog()
    fetchContacts()
  } catch (err) {
    error.value = err.response?.data?.message || 'Falha ao criar contato'
    console.error('Create contact error:', err)
  } finally {
    savingContact.value = false
  }
}

const updateContact = async () => {
  if (!newContact.value.name || !newContact.value.email || !newContact.value.phone) {
    error.value = 'Preencha todos os campos'
    return
  }

  savingContact.value = true
  error.value = null
  try {
    const response = await api.put(`/Contacts/${editingContactId.value}`, newContact.value)
    console.log('Contato atualizado:', response.data)
    
    closeDialog()
    fetchContacts()
  } catch (err) {
    error.value = err.response?.data?.message || 'Falha ao atualizar contato'
    console.error('Update contact error:', err)
  } finally {
    savingContact.value = false
  }
}

const deleteContact = async (id) => {
  if (!confirm('Tem certeza que quer deletar este contato?')) {
    return
  }

  try {
    await api.delete(`/Contacts/${id}`)
    console.log('Contato deletado:', id)
    fetchContacts()
  } catch (err) {
    error.value = 'Falha ao deletar contato'
    console.error('Delete contact error:', err)
  }
}

onMounted(() => {
  if (!authStore.isAuthenticated) {
    router.push('/login')
  } else {
    fetchContacts()
  }
})
</script>

<style scoped>
.contacts-container {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.page-header h1 {
  margin: 0;
  color: #333;
  font-size: 2rem;
}

.btn-primary {
  padding: 0.75rem 1.5rem;
  background-color: #0066cc;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.3s;
}

.btn-primary:hover {
  background-color: #0052a3;
}

.btn-secondary {
  padding: 0.75rem 1.5rem;
  background-color: #999;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.3s;
}

.btn-secondary:hover {
  background-color: #777;
}

.btn-edit {
  padding: 0.5rem 1rem;
  background-color: #2196f3;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.3s;
  margin-right: 0.5rem;
}

.btn-edit:hover {
  background-color: #1976d2;
}

.btn-danger {
  padding: 0.5rem 1rem;
  background-color: #d32f2f;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.3s;
}

.btn-danger:hover {
  background-color: #b71c1c;
}

.loading {
  text-align: center;
  padding: 2rem;
  color: #666;
  font-size: 1.1rem;
}

.empty-state {
  text-align: center;
  padding: 2rem;
  color: #999;
  background: #f9f9f9;
  border-radius: 8px;
}

.contacts-table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.contacts-table thead {
  background-color: #f5f5f5;
  border-bottom: 2px solid #ddd;
}

.contacts-table th {
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  color: #333;
}

.contacts-table td {
  padding: 1rem;
  border-bottom: 1px solid #eee;
  color: #666;
}

.contacts-table tbody tr:hover {
  background-color: #f9f9f9;
}

.actions {
  display: flex;
  gap: 0.5rem;
}

/* Dialog */
.dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.dialog-card {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  max-width: 500px;
  width: 100%;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
}

.dialog-card h2 {
  margin-bottom: 1.5rem;
  color: #333;
}

.field {
  margin-bottom: 1.5rem;
}

.field label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #333;
}

.field input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  box-sizing: border-box;
}

.field input:focus {
  border-color: #0066cc;
  outline: none;
  box-shadow: 0 0 0 2px rgba(0, 102, 204, 0.1);
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 2rem;
}

.error {
  color: #d32f2f;
  padding: 0.75rem;
  background-color: #ffebee;
  border-radius: 4px;
  margin-top: 1rem;
  font-size: 0.9rem;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>