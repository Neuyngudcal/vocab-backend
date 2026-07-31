<template>
  <div class="page-container">
    <div class="content-wrapper">
      
      <!-- Back button -->
      <div class="mb-6 flex" style="margin-top: 3rem;">
        <router-link to="/words" class="btn-back">
          <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Back to Vocabulary
        </router-link>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="empty-state">
        <div class="spinner"></div>
        <p>Loading details...</p>
      </div>

      <!-- Detail Card -->
      <div v-else-if="word" class="detail-card">
        
        <div class="lang-section en-section">
          <span class="lang-label label-en">English</span>
          <h1 class="word-text">{{ word.english }}</h1>
        </div>

        <div class="divider"></div>

        <div class="lang-section de-section">
          <span class="lang-label label-de">German</span>
          <h1 class="word-text">{{ word.german }}</h1>
        </div>

      </div>
      
      <!-- Not found -->
      <div v-else class="empty-state border-dashed">
        <svg class="empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        <h3>Word not found</h3>
        <p>This word might have been deleted or doesn't exist.</p>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { viewWordsById } from '../helps/api.js'

const route = useRoute()
const word = ref(null)
const loading = ref(true)

const fetchWord = async () => {
  const id = route.params.id
  loading.value = true
  const data = await viewWordsById(id)
  if (data) {
    word.value = data
  }
  loading.value = false
}

onMounted(() => {
  fetchWord()
})

</script>
