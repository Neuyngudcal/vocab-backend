<template>
  <div class="page-container">
    <div class="content-wrapper" style="max-width: 500px; margin: 0 auto;">
      
      <!-- Header -->
      <div class="header-section">
        <h1 class="page-title font-anton">Add New Word</h1>
        <p class="page-subtitle">Expand your vocabulary by adding a new English-German pair.</p>
      </div>

      <!-- Form Card -->
      <div class="form-card">
        <form @submit.prevent="handleSubmit" class="word-form">
          
          <div class="form-group">
            <label for="english" class="form-label label-en">English Word</label>
            <input 
              id="english"
              v-model="form.english" 
              type="text" 
              placeholder="e.g. Apple" 
              class="form-input"
              autofocus
            >
          </div>

          <div class="form-group mt-2">
            <label for="german" class="form-label label-de">German Translation</label>
            <input 
              id="german"
              v-model="form.german" 
              type="text" 
              placeholder="e.g. Apfel" 
              class="form-input"
            >
          </div>

          <div v-if="errorMessage" class="error-message">
            <svg class="error-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {{ errorMessage }}
          </div>

          <div class="form-actions">
            <button type="button" @click="$router.push('/words')" class="btn-cancel">
              Cancel
            </button>
            <button type="submit" class="btn-submit" :disabled="isSubmitting">
              <span v-if="isSubmitting" class="spinner-small"></span>
              <span v-else>Save Word</span>
            </button>
          </div>
        </form>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { addNewWord } from '../helps/api.js'
import { toast } from 'vue3-toastify'

const router = useRouter()
const form = ref({ english: '', german: '' })
const isSubmitting = ref(false)
const errorMessage = ref('')

const handleSubmit = async () => {
  errorMessage.value = ''
  
  const en = form.value.english.trim()
  const de = form.value.german.trim()
  
  if (!en || !de) {
    errorMessage.value = 'Both English and German words are required.'
    return
  }

  isSubmitting.value = true
  const res = await addNewWord({ english: en, german: de })
  isSubmitting.value = false

  if (res) {
    toast.success('Word added successfully!')
    router.push('/words')
  } else {
    errorMessage.value = 'Failed to add the word. Please check the backend connection.'
  }
}
</script>
