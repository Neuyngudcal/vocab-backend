<template>
  <div class="app-container">
    <header class="app-header">
      <router-link to="/" class="brand-logo">
        <span class="logo-icon">✨</span>
        VocabBuilder
      </router-link>
      <nav class="main-nav">
        <router-link to="/words" class="nav-link">My Words</router-link>
        <router-link to="/words/new" class="nav-link">Add New</router-link>
        <router-link to="/words/test" class="nav-link highlight-link">Practice Test</router-link>
      </nav>
    </header>

    <main class="main-content">
      <router-view />
    </main>
    
    <footer class="app-footer">
      <router-link to="/qa" class="footer-link">Have a question? Contact us.</router-link>
      <span class="footer-copy">© 2026 VocabBuilder App</span>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style src="./style.css"></style>