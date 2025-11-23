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

    <!-- ✅ TABELA (DESKTOP) + CARDS (MOBILE) -->
    <div v-else class="contacts-wrapper">
      <!-- Tabela para desktop -->
      <table class="contacts-table">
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
                @click="openDeleteConfirmation(contact.id)"
              >
                Apagar
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Cards para mobile -->
      <div class="contacts-cards">
        <div v-for="contact in contacts" :key="contact.id" class="contact-card">
          <div class="card-header">
            <h3>{{ contact.name }}</h3>
          </div>
          <div class="card-body">
            <div class="card-field">
              <span class="card-label">Email:</span>
              <span class="card-value">{{ contact.email }}</span>
            </div>
            <div class="card-field">
              <span class="card-label">Telefone:</span>
              <span class="card-value">{{ contact.phone }}</span>
            </div>
            <div class="card-field">
              <span class="card-label">Data:</span>
              <span class="card-value">{{ formatDate(contact.createdAt) }}</span>
            </div>
          </div>
          <div class="card-footer">
            <button 
              class="btn-edit"
              @click="openEditDialog(contact)"
            >
              Editar
            </button>
            <button 
              class="btn-danger"
              @click="openDeleteConfirmation(contact.id)"
            >
              Apagar
            </button>
          </div>
        </div>
      </div>
    </div>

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

    <!-- Modal de Confirmação de Exclusão -->
    <div v-if="showDeleteConfirmation" class="dialog-overlay">
      <div class="delete-confirmation-card">
        <h2>Confirmar Exclusão</h2>
        <p>Tem certeza que quer remover esse registro?</p>
        
        <div class="confirmation-footer">
          <button 
            class="btn-cancel"
            @click="closeDeleteConfirmation"
          >
            Cancelar
          </button>
          <button 
            class="btn-confirm-delete"
            @click="confirmDelete"
            :disabled="deletingContact"
          >
            {{ deletingContact ? 'Removendo...' : 'Remover' }}
          </button>
        </div>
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
const showDeleteConfirmation = ref(false)
const deletingContact = ref(false)
const contactToDelete = ref(null)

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

const openDeleteConfirmation = (contactId) => {
  contactToDelete.value = contactId
  showDeleteConfirmation.value = true
}

const closeDeleteConfirmation = () => {
  showDeleteConfirmation.value = false
  contactToDelete.value = null
}

const confirmDelete = async () => {
  if (!contactToDelete.value) return

  deletingContact.value = true
  try {
    await api.delete(`/Contacts/${contactToDelete.value}`)
    console.log('Contato apagado:', contactToDelete.value)
    closeDeleteConfirmation()
    fetchContacts()
  } catch (err) {
    error.value = 'Falha ao apagar contato'
    console.error('Delete contact error:', err)
    closeDeleteConfirmation()
  } finally {
    deletingContact.value = false
  }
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

onMounted(() => {
  if (!authStore.isAuthenticated) {
    router.push('/login')
  } else {
    fetchContacts()
  }
})
</script>

<style scoped>
* {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

.contacts-container {
  padding: 0;
  margin: 0;
  background-color: #f5f5f5;
  display: flex;
  flex-direction: column;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2rem;
  background: linear-gradient(135deg, #1e88e5 0%, #0d47a1 100%);
  color: white;
  margin: 0;
  flex-shrink: 0;
}

.page-header h1 {
  margin: 0;
  color: white;
  font-size: 1.8rem;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.btn-primary {
  padding: 0.75rem 1.5rem;
  background-color: #ffffff;
  color: #0d47a1;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.btn-primary:hover {
  background-color: #0d47a1;
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.btn-secondary {
  padding: 0.75rem 1.5rem;
  background-color: #e0e0e0;
  color: #333;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.95rem;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  background-color: #333;
  color: #e0e0e0;
}

.btn-edit {
  padding: 0.5rem 1rem;
  background-color: #1976d2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  margin-right: 0.5rem;
}

.btn-edit:hover {
  background-color: white;
  color: #1976d2;
}

.btn-danger {
  padding: 0.5rem 1rem;
  background-color: #d32f2f;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.btn-danger:hover {
  background-color: white;
  color: #d32f2f;
}

.loading {
  text-align: center;
  padding: 2rem;
  color: #666;
  font-size: 1.1rem;
  margin: 1rem;
}

.empty-state {
  text-align: center;
  padding: 2rem;
  color: #999;
  background: white;
  border-radius: 8px;
  margin: 1rem;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

.contacts-wrapper {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
}

/* ========== TABELA (DESKTOP) ========== */
.contacts-table {
  width: 100%;
  border-collapse: collapse;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  background: white;
  display: none;
}

.contacts-table thead {
  background-color: #0d47a1;
  color: white;
}

.contacts-table th {
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  font-size: 0.95rem;
  letter-spacing: 0.3px;
}

.contacts-table tbody tr {
  border-bottom: 1px solid #e8e8e8;
  transition: background-color 0.2s ease;
}

.contacts-table tbody tr:nth-child(odd) {
  background-color: #ffffff;
}

.contacts-table tbody tr:nth-child(even) {
  background-color: #f8f9fa;
}

.contacts-table tbody tr:hover {
  background-color: #f0f0f0;
}

.contacts-table td {
  padding: 1rem;
  color: #333;
  font-size: 0.95rem;
}

.contacts-table .actions {
  display: flex;
  gap: 0.5rem;
}

/* ========== CARDS (MOBILE) ========== */
.contacts-cards {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

.contact-card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.card-header {
  padding: 1rem;
  background: linear-gradient(135deg, #1e88e5 0%, #0d47a1 100%);
  color: white;
}

.card-header h3 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
}

.card-body {
  padding: 1rem;
}

.card-field {
  display: flex;
  flex-direction: column;
  margin-bottom: 0.75rem;
}

.card-field:last-child {
  margin-bottom: 0;
}

.card-label {
  font-weight: 600;
  color: #0d47a1;
  font-size: 0.85rem;
  margin-bottom: 0.25rem;
}

.card-value {
  color: #333;
  font-size: 0.95rem;
  word-break: break-word;
}

.card-footer {
  padding: 1rem;
  background-color: #f8f9fa;
  display: flex;
  gap: 0.5rem;
}

.card-footer .btn-edit,
.card-footer .btn-danger {
  flex: 1;
  margin: 0;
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
  width: 90%;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  animation: slideUp 0.3s ease;
}

.delete-confirmation-card {
  background: linear-gradient(135deg, #1e88e5 0%, #0d47a1 100%);
  padding: 2.5rem;
  border-radius: 8px;
  max-width: 400px;
  width: 90%;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  animation: slideUp 0.3s ease;
  color: white;
}

.delete-confirmation-card h2 {
  margin: 0 0 1rem 0;
  font-size: 1.5rem;
  font-weight: 600;
}

.delete-confirmation-card p {
  margin: 0 0 2rem 0;
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.95);
  line-height: 1.5;
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.dialog-card h2 {
  margin: 0 0 1.5rem 0;
  color: #0d47a1;
  font-size: 1.5rem;
  font-weight: 600;
}

.field {
  margin-bottom: 1.5rem;
}

.field label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #333;
  font-size: 0.95rem;
}

.field input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  box-sizing: border-box;
  transition: all 0.3s ease;
}

.field input:focus {
  border-color: #1976d2;
  outline: none;
  box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.1);
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 2rem;
}

.confirmation-footer {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 2rem;
}

.btn-cancel {
  padding: 0.75rem 1.5rem;
  background-color: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.95rem;
  transition: all 0.3s ease;
}

.btn-cancel:hover {
  background-color: white;
  color: #0d47a1;
  border-color: white;
}

.btn-confirm-delete {
  padding: 0.75rem 1.5rem;
  background-color: white;
  color: #d32f2f;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.95rem;
  transition: all 0.3s ease;
}

.btn-confirm-delete:hover {
  background-color: #d32f2f;
  color: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.error {
  color: #c62828;
  padding: 0.75rem;
  background-color: #ffebee;
  border-radius: 4px;
  margin-top: 1rem;
  font-size: 0.9rem;
  border-left: 4px solid #d32f2f;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

button:disabled:hover {
  transform: none;
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    gap: 1rem;
    padding: 1.5rem 1rem;
  }

  .page-header h1 {
    font-size: 1.4rem;
    width: 100%;
  }

  .btn-primary {
    width: 100%;
  }

  .contacts-table {
    display: none;
  }

  .contacts-cards {
    display: grid;
  }

  .dialog-card {
    width: 95%;
    padding: 1.5rem;
  }

  .delete-confirmation-card {
    width: 95%;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .contacts-table {
    display: table;
  }

  .contacts-cards {
    display: none;
  }

  .contacts-table th,
  .contacts-table td {
    padding: 0.9rem;
    font-size: 0.9rem;
  }

  .page-header {
    padding: 1.5rem;
  }

  .page-header h1 {
    font-size: 1.5rem;
  }
}

@media (min-width: 1025px) {
  .contacts-table {
    display: table;
  }

  .contacts-cards {
    display: none;
  }

  .contacts-table th,
  .contacts-table td {
    padding: 1rem;
    font-size: 0.95rem;
  }

  .page-header {
    padding: 2rem;
  }

  .page-header h1 {
    font-size: 1.8rem;
  }
}
</style>