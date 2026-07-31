<template>
  <div class="page-container">
    <div class="content-wrapper flashcard-wrapper">
      <div class="header-section text-center">
        <h1 class="page-title font-anton">PRACTICE FLASHCARDS</h1>
        <p class="page-subtitle">Test your memory. Tap the card to flip.</p>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="empty-state">
        <div class="spinner"></div>
        <p>Loading flashcards...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="words.length === 0" class="empty-state border-dashed">
        <svg class="empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
        </svg>
        <h3>No words available</h3>
        <p>Please add some words to your vocabulary first.</p>
        <router-link to="/words/new" class="btn mt-4">Add Words</router-link>
      </div>

      <!-- Flashcard Area -->
      <div v-else class="flashcard-container">
        
        <!-- Progress Bar -->
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: progressPercentage + '%' }"></div>
        </div>
        <div class="progress-text">
          {{ currentIndex + 1 }} / {{ words.length }}
        </div>

        <!-- The Card -->
        <div class="flashcard-scene" @click="flipCard">
          <div class="flashcard" :class="{ 'is-flipped': isFlipped }">
            
            <!-- Front (English) -->
            <div class="flashcard-face flashcard-front glass-card">
              <span class="lang-label label-en">English</span>
              <h2 class="word-display">{{ currentWord.english }}</h2>
              <p class="flip-hint">Tap to see translation</p>
            </div>
            
            <!-- Back (German) -->
            <div class="flashcard-face flashcard-back glass-card">
              <span class="lang-label label-de">German</span>
              <h2 class="word-display">{{ currentWord.german }}</h2>
              <p class="flip-hint">Tap to go back</p>
            </div>

          </div>
        </div>

        <!-- Controls -->
        <div class="controls">
          <button class="btn-icon control-btn" @click="prevCard" :disabled="currentIndex === 0" title="Previous">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
          </button>
          
          <button class="btn-primary shuffle-btn" @click="shuffleCards">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" class="w-5 h-5 mr-2"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/></svg>
            Shuffle
          </button>
          
          <button class="btn-icon control-btn" @click="nextCard" :disabled="currentIndex === words.length - 1" title="Next">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { viewAllWords } from '../helps/api.js'

const words = ref([])
const loading = ref(true)
const currentIndex = ref(0)
const isFlipped = ref(false)

const fetchWords = async () => {
  loading.value = true
  const data = await viewAllWords()
  if (data && data.length > 0) {
    words.value = data
  }
  loading.value = false
}

onMounted(() => {
  fetchWords()
})

const currentWord = computed(() => {
  return words.value[currentIndex.value] || {}
})

const progressPercentage = computed(() => {
  if (words.value.length === 0) return 0
  return ((currentIndex.value + 1) / words.value.length) * 100
})

const flipCard = () => {
  isFlipped.value = !isFlipped.value
}

const nextCard = () => {
  if (currentIndex.value < words.value.length - 1) {
    isFlipped.value = false
    setTimeout(() => {
      currentIndex.value++
    }, 150)
  }
}

const prevCard = () => {
  if (currentIndex.value > 0) {
    isFlipped.value = false
    setTimeout(() => {
      currentIndex.value--
    }, 150)
  }
}

const shuffleCards = () => {
  isFlipped.value = false
  setTimeout(() => {
    // Fisher-Yates shuffle
    const shuffled = [...words.value]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    words.value = shuffled
    currentIndex.value = 0
  }, 300)
}
</script>
