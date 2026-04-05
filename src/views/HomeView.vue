<script setup lang="ts">
import { skills, summary } from '../data/portfolio'
</script>

<template>
  <main class="page hero-page">
    <section class="hero-center">
      <h1 class="hero-title">Hi! I'm <span>Muhammad Faizan.</span></h1>
      <p class="hero-sub">{{ summary }}</p>
      <div class="hero-actions">
        <RouterLink to="/experience" class="cta-btn">More About Me</RouterLink>
        <a href="/FaizanSaif-FullStack.pdf" class="cta-btn" download>Download Resume</a>
      </div>
      <div class="chips hero-skills">
        <span v-for="skill in skills" :key="skill" class="chip">{{ skill }}</span>
      </div>
    </section>

    <section class="hero-footer">
      <div>
        <p>Let's work together</p>
        <a href="mailto:muhammadfaizansaif5@gmail.com">muhammadfaizansaif5@gmail.com</a>
      </div>
      <!-- <p>+92 309 4555022</p> -->
    </section>
  </main>
</template>
