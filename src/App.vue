<template>
  <div class="site-shell">
    <header class="site-header">
      <div class="site-brand">
        <RouterLink to="/">Northfield Studio</RouterLink>
      </div>

      <nav class="site-nav" aria-label="Primary navigation">
        <RouterLink to="/" class="nav-link">Home</RouterLink>
        <RouterLink to="/about" class="nav-link">About</RouterLink>
        <RouterLink to="/services" class="nav-link">Services</RouterLink>
        <RouterLink to="/start" class="nav-link">Miner</RouterLink>
        <RouterLink to="/contact" class="nav-link">Contact</RouterLink>
      </nav>
    </header>

    <main class="site-main">
      <router-view />
    </main>

    <footer class="site-footer">
      <p>Simple websites, clear messaging, and dependable support.</p>
    </footer>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';
</script>
