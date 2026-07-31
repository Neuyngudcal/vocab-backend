<template>
  <div>
    <section class="hero-section">
      <!-- Animated background Glows -->
      <div class="glow glow-purple"></div>
      <div class="glow glow-amber"></div>
      <div class="glow glow-blue"></div>

      <!-- Subtle Grid Pattern -->
      <div class="grid-pattern"></div>
      
      <div class="hero-content">
        <!-- Hero Content -->
        <div class="hero-left text-center" style="max-width: 800px; margin: 0 auto; display: flex; flex-direction: column; align-items: center;">
          <div class="badge mb-6" style="margin-bottom: 1.5rem;">✨ The #1 App for Language Learners</div>
          
          <h1 class="hero-title font-anton mb-6" style="margin-bottom: 1.5rem;">
            Build & Master Your Vocabulary
          </h1>
          
          <p class="hero-description mb-8" style="margin-bottom: 2rem;">
            Create custom word lists, test your memory with interactive flashcards, and learn new languages efficiently. No account required—start building your vocabulary in seconds.
          </p>
          
          <div class="hero-actions" style="justify-content: center; width: 100%;">
            <router-link to="/words" class="btn-start">
              <span>View Your Words</span>
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </router-link>

            <router-link to="/words/test" class="btn-explore">
              Practice Flashcards
            </router-link>
          </div>
          
          <div class="trust-badges mt-10" style="margin-top: 3rem;">
            <div class="trust-item">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
              No Sign-up Required
            </div>
            <div class="trust-item">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
              Fast & Secure
            </div>
            <div class="trust-item">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
              Interactive Flashcards
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Marquee Banner -->
    <div style="background-color: #fbbf24; color: black; padding: 1rem 0; overflow: hidden; border-top: 1px solid #000; border-bottom: 1px solid #000;">
      <div class="marquee-content font-anton text-2xl tracking-wider">
        <span style="margin: 0 2rem;">LEARN ENGLISH ⇄ GERMAN</span>
        <span style="margin: 0 2rem;">•</span>
        <span style="margin: 0 2rem;">MASTER YOUR VOCABULARY</span>
        <span style="margin: 0 2rem;">•</span>
        <span style="margin: 0 2rem;">INTERACTIVE FLASHCARDS</span>
        <span style="margin: 0 2rem;">•</span>
        <span style="margin: 0 2rem;">NO ACCOUNT NEEDED</span>
        <span style="margin: 0 2rem;">•</span>
        <span style="margin: 0 2rem;">LEARN ENGLISH ⇄ GERMAN</span>
        <span style="margin: 0 2rem;">•</span>
        <span style="margin: 0 2rem;">MASTER YOUR VOCABULARY</span>
        <span style="margin: 0 2rem;">•</span>
        <span style="margin: 0 2rem;">INTERACTIVE FLASHCARDS</span>

        <span style="margin: 0 2rem;">LEARN ENGLISH ⇄ GERMAN</span>
        <span style="margin: 0 2rem;">•</span>
        <span style="margin: 0 2rem;">MASTER YOUR VOCABULARY</span>
        <span style="margin: 0 2rem;">•</span>
        <span style="margin: 0 2rem;">INTERACTIVE FLASHCARDS</span>
        <span style="margin: 0 2rem;">•</span>
        <span style="margin: 0 2rem;">NO ACCOUNT NEEDED</span>
        <span style="margin: 0 2rem;">•</span>
        <span style="margin: 0 2rem;">LEARN ENGLISH ⇄ GERMAN</span>
        <span style="margin: 0 2rem;">•</span>
        <span style="margin: 0 2rem;">MASTER YOUR VOCABULARY</span>
        <span style="margin: 0 2rem;">•</span>
        <span style="margin: 0 2rem;">INTERACTIVE FLASHCARDS</span>
      </div>
    </div>

    <!-- Features Bento Grid -->
    <section class="page-container" style="padding-top: 5rem; padding-bottom: 5rem; background-color: #fafafa; min-height: auto;">
      <div class="content-wrapper" style="max-width: 1000px;">
        <div class="text-center mb-16" style="margin-bottom: 4rem;">
          <h2 class="font-anton" style="font-size: 3rem; margin-bottom: 1rem; color: #111827;">Why Choose Vocab?</h2>
          <p style="color: #6b7280; font-size: 1.25rem;">Everything you need to memorize words faster and retain them longer.</p>
        </div>

        <div class="bento-grid">
          <!-- Feature 1 -->
          <div class="feature-card" style="padding: 2.5rem; border-radius: 1.5rem;">
            <div style="width: 3.5rem; height: 3.5rem; background-color: #fefce8; color: #fbbf24; border-radius: 1rem; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem;">
              <svg width="28" height="28" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
            </div>
            <h3 style="font-size: 1.5rem; font-weight: bold; margin-bottom: 1rem;">Add Words Quickly</h3>
            <p style="color: #6b7280; line-height: 1.6;">Easily input English and German word pairs. Our frictionless interface lets you build your dictionary in seconds without any annoying pop-ups.</p>
          </div>

          <!-- Feature 2 -->
          <div class="feature-card bg-accent" style="padding: 2.5rem; border-radius: 1.5rem;">
            <div style="width: 3.5rem; height: 3.5rem; background-color: rgba(255,255,255,0.1); color: #fbbf24; border-radius: 1rem; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem;">
              <svg width="28" height="28" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            </div>
            <h3 style="font-size: 1.5rem; font-weight: bold; margin-bottom: 1rem; color: white;">Interactive Flashcards</h3>
            <p style="color: #d1d5db; line-height: 1.6;">Test your memory with our beautiful 3D flip cards. Shuffle your deck, track your progress, and master your vocabulary lists through active recall.</p>
            <div style="margin-top: 2.5rem;">
               <router-link to="/words/test" class="btn-primary" style="display: inline-flex; border-radius: 9999px; padding: 0.875rem 1.75rem; font-weight: bold; text-decoration: none;">Try Now</router-link>
            </div>
          </div>

          <!-- Feature 3 -->
          <div class="feature-card" style="padding: 2.5rem; border-radius: 1.5rem;">
            <div style="width: 3.5rem; height: 3.5rem; background-color: #eff6ff; color: #3b82f6; border-radius: 1rem; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem;">
              <svg width="28" height="28" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h3 style="font-size: 1.5rem; font-weight: bold; margin-bottom: 1rem;">Fast & Secure</h3>
            <p style="color: #6b7280; line-height: 1.6;">Everything is stored securely. Access your vocabulary lists instantly with zero loading screens.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="app-footer">
      <div class="footer-content">
        <router-link to="/qa" class="footer-link">Have a question? Contact us.</router-link>
        <span class="footer-copy">©2026 POLLCO</span>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  window.scrollTo(0, 0)
})
</script>