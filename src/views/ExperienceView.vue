<script setup lang="ts">
import { experience } from '../data/portfolio'
</script>

<template>
  <main class="page content-page">
    <section class="content-wrap">
      <h2 class="section-title">About <span>Me</span></h2>
      <p class="lead">
        Full-stack engineer focused on building clean, scalable, and reliable applications with Vue.js and
        PHP ecosystems.
      </p>

      <h3 class="sub-heading">Experience</h3>
      <article v-for="item in experience" :key="item.role + item.company" class="timeline-item">
        <div class="timeline-head">
          <h3>{{ item.role }}</h3>
          <span>{{ item.duration }}</span>
        </div>
        <p class="company">{{ item.company }}</p>
        <ul>
          <li v-for="point in item.points" :key="point">{{ point }}</li>
        </ul>
      </article>
    </section>
  </main>
</template>
