<template>
  <div class="page-container">
    <div class="content-wrapper">
      <div class="header-section text-center" style="margin-bottom: 3rem;">
        <h1 class="page-title font-anton">Frequently Asked Questions</h1>
        <p class="page-subtitle">Find quick answers about building and mastering your vocabulary.</p>
      </div>

      <div class="qa-form">
        <div 
          v-for="(faq, faqIndex) in faqs" 
          :key="faqIndex"
          class="question-card"
          @click="toggleFaq(faqIndex)"
        >
          <div class="card-header" style="padding: 1.5rem; display: flex; justify-content: space-between; align-items: center;">
            <span style="font-weight: bold; font-size: 1.125rem; color: #111827;">{{ faq.question }}</span>
            <span class="btn-icon" style="color: #111827; transition: transform 0.3s;" :style="{ transform: activeIndex === faqIndex ? 'rotate(180deg)' : 'none' }">
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
            </span>
          </div>
          <div v-show="activeIndex === faqIndex" style="padding: 0 1.5rem 1.5rem; color: #4b5563; font-size: 1rem; line-height: 1.6; border-top: 1px solid #f3f4f6; padding-top: 1rem;">
            {{ faq.answer }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeIndex = ref(0)

const faqs = [
  {
    question: "Do I need to create an account to use the vocabulary builder?",
    answer: "No! The app is built for zero friction. You can create, manage, and practice your vocabulary instantly without registering or remembering passwords."
  },
  {
    question: "How do I practice the words I've added?",
    answer: "You can navigate to the 'Practice Flashcards' section from the home page or the top menu. It offers an interactive 3D flashcard experience to help test your memory and learn actively."
  },
  {
    question: "Can I add words in languages other than English and German?",
    answer: "Currently, the app is optimized visually for English-German pairs, but you can technically input any text you want into the input fields."
  },
  {
    question: "Are my words saved permanently?",
    answer: "Yes, the words you add are securely saved in our backend database so you won't lose them when you close your browser or switch devices."
  }
]

const toggleFaq = (faqIndex) => {
  activeIndex.value = activeIndex.value === faqIndex ? null : faqIndex
}
</script>