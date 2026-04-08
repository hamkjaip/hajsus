<template>
  <div class="page-stack">
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">Modern, simple, dependable</p>
        <h1>Build a clean web presence that feels easy to use.</h1>
        <p class="lead">
          Northfield Studio helps small teams launch clear, fast, and practical
          websites without unnecessary complexity.
        </p>

        <div class="hero-actions">
          <RouterLink to="/services" class="button-primary">View Services</RouterLink>
          <RouterLink to="/contact" class="button-secondary">Get in Touch</RouterLink>
        </div>
      </div>

      <div class="hero-panel">
        <p class="panel-label">What matters most</p>
        <ul class="feature-list">
          <li>Clear navigation and readable content</li>
          <li>Layouts that work on desktop and mobile</li>
          <li>Focused pages that guide visitors quickly</li>
        </ul>
      </div>
    </section>

    <section class="section-grid">
      <article class="card">
        <p class="card-kicker">Planning</p>
        <h2>Structure before styling</h2>
        <p>
          We start with the page flow, content priorities, and navigation so
          the site feels straightforward from the first visit.
        </p>
      </article>

      <article class="card">
        <p class="card-kicker">Design</p>
        <h2>Simple visuals that stay useful</h2>
        <p>
          Typography, spacing, and color are kept intentional so the result
          feels polished without looking crowded.
        </p>
      </article>

      <article class="card">
        <p class="card-kicker">Support</p>
        <h2>Updates that stay manageable</h2>
        <p>
          When the site needs changes, the structure stays easy to extend and
          maintain over time.
        </p>
      </article>
    </section>

    <section class="section-banner">
      <div>
        <p class="eyebrow">Straightforward process</p>
        <h2>From first draft to launch, keep the experience readable and calm.</h2>
      </div>
      <RouterLink to="/about" class="text-link">Learn More</RouterLink>
    </section>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';
</script>
