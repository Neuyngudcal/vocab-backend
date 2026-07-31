<template>
  <div class="app-container">
    <header class="navbar" :class="{ 'navbar-light': $route.name !== 'Home' }">
      <router-link to="/" class="logo font-anton">
        Vocab
      </router-link>
      
      <div class="menu-container">
        <button class="btn-icon" aria-label="Menu" @click.stop="isMenuOpen = !isMenuOpen">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="1"></circle>
            <circle cx="12" cy="5" r="1"></circle>
            <circle cx="12" cy="19" r="1"></circle>
          </svg>
        </button>

        <transition name="fade">
          <div v-if="isMenuOpen" class="dropdown-menu">
            <router-link to="/words" class="dropdown-item" @click="isMenuOpen = false">Word List</router-link>
            <router-link to="/words/new" class="dropdown-item" @click="isMenuOpen = false">Add New Word</router-link>
            <router-link to="/words/test" class="dropdown-item" @click="isMenuOpen = false">Practice Flashcards</router-link>
          </div>
        </transition>
      </div>
    </header>

    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isMenuOpen = ref(false)

const closeMenu = (e) => {
  if (!e.target.closest('.menu-container')) {
    isMenuOpen.value = false
  }
}

onMounted(() => document.addEventListener('click', closeMenu))
onUnmounted(() => document.removeEventListener('click', closeMenu))
</script>