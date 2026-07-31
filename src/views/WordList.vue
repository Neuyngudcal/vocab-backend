<template>
  <div class="page-container">
    <div class="content-wrapper">
      
      <!-- Header -->
      <div class="header-section">
        <div>
          <h1 class="page-title font-anton">ALL VOCABULARY</h1>
          <p class="page-subtitle">Manage and learn your words effectively.</p>
        </div>
      </div>

      <!-- Controls: Search & Sort -->
      <div class="controls-card">
        <div class="search-wrapper">
          <svg class="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Search words in English or German..." 
            class="search-input"
          >
        </div>
        
        <button @click="toggleSort" class="sort-btn">
          <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path v-if="sortOrder === 'newest'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4" />
          </svg>
          {{ sortOrder === 'newest' ? 'Newest First' : 'Oldest First' }}
        </button>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="empty-state">
        <div class="spinner"></div>
        <p>Loading vocabulary...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="filteredWords.length === 0" class="empty-state border-dashed">
        <svg class="empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
        <h3>No words found</h3>
        <p>Try adjusting your search or add a new word.</p>
        <button v-if="searchQuery" @click="searchQuery = ''" class="clear-btn">Clear Search</button>
      </div>

      <!-- Word Grid -->
      <div v-else class="word-grid">
        <div v-for="word in filteredWords" :key="word._id" class="word-card" :class="{ 'editing-mode': editingId === word._id }">
          
          <div class="card-content">
            <!-- Inline Edit Mode -->
            <template v-if="editingId === word._id">
              <div class="edit-form-group">
                <span class="lang-label label-en">English</span>
                <input v-model="editForm.english" class="edit-input" type="text" placeholder="English word" autofocus>
              </div>

              <div class="divider"></div>

              <div class="edit-form-group">
                <span class="lang-label label-de">German</span>
                <input v-model="editForm.german" class="edit-input" type="text" placeholder="German word">
              </div>

              <div class="edit-actions mt-3">
                <button @click="cancelEdit" class="btn-cancel">Cancel</button>
                <button @click="saveEdit(word._id)" class="btn-save">Save</button>
              </div>
            </template>

            <!-- Read Only Mode -->
            <template v-else>
              <div class="card-header">
                <div>
                  <span class="lang-label label-en">English</span>
                  <h3 class="word-text">{{ word.english }}</h3>
                </div>
                
                <!-- Actions -->
                <div class="card-actions">
                  <button @click="startEdit(word)" class="action-btn edit-btn" title="Edit Inline">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
                    </svg>
                  </button>
                  <button @click.prevent="handleDelete(word._id)" class="action-btn delete-btn" title="Delete">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                    </svg>
                  </button>
                </div>
              </div>

              <div class="divider"></div>

              <div>
                <span class="lang-label label-de">German</span>
                <h3 class="word-text">{{ word.german }}</h3>
              </div>
            </template>
          </div>
          
          <!-- Overlay link for details (hidden when editing) -->
          <router-link v-if="editingId !== word._id" :to="`/words/show/${word._id}`" class="card-link-overlay"></router-link>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { viewAllWords, deleteWord, editWord } from '../helps/api.js'
import { toast } from 'vue3-toastify'

const words = ref([])
const loading = ref(true)
const searchQuery = ref('')
const sortOrder = ref('newest') 

// Inline Edit State
const editingId = ref(null)
const editForm = ref({ english: '', german: '' })

const fetchWords = async () => {
  loading.value = true
  const data = await viewAllWords()
  if (data) {
    words.value = data
  }
  loading.value = false
}

onMounted(() => {
  fetchWords()
})

const toggleSort = () => {
  sortOrder.value = sortOrder.value === 'newest' ? 'oldest' : 'newest'
}

const filteredWords = computed(() => {
  let result = [...words.value]
  
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(w => 
      w.english.toLowerCase().includes(q) || 
      w.german.toLowerCase().includes(q)
    )
  }
  
  result.sort((a, b) => {
    const dateA = a.createdAt ? new Date(a.createdAt).getTime() : parseInt(a._id.substring(0,8), 16)
    const dateB = b.createdAt ? new Date(b.createdAt).getTime() : parseInt(b._id.substring(0,8), 16)
    return sortOrder.value === 'newest' ? dateB - dateA : dateA - dateB
  })
  
  return result
})

const handleDelete = async (id) => {
  if (confirm('Are you sure you want to delete this word?')) {
    const res = await deleteWord(id)
    if (res) {
      words.value = words.value.filter(w => w._id !== id)
      toast.success('Word deleted successfully!')
    } else {
      toast.error('Failed to delete word.')
    }
  }
}

// Inline Edit Methods
const startEdit = (word) => {
  editingId.value = word._id
  editForm.value = { english: word.english, german: word.german }
}

const cancelEdit = () => {
  editingId.value = null
  editForm.value = { english: '', german: '' }
}

const saveEdit = async (id) => {
  if (!editForm.value.english.trim() || !editForm.value.german.trim()) {
    toast.warning("Words cannot be empty!");
    return;
  }
  
  const res = await editWord(id, editForm.value)
  if (res) {
    // Update local state
    const index = words.value.findIndex(w => w._id === id)
    if (index !== -1) {
      words.value[index].english = editForm.value.english
      words.value[index].german = editForm.value.german
    }
    cancelEdit()
    toast.success("Word updated successfully!")
  } else {
    toast.error("Failed to update word.");
  }
}
</script>