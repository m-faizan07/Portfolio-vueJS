<script setup lang="ts">
import { projects } from '../data/portfolio'
</script>

<template>
  <main class="page content-page">
    <section class="content-wrap">
      <h2 class="section-title">Featured <span>Projects</span></h2>
      <div class="project-grid gallery">
        <article v-for="project in projects" :key="project.name" class="project">
          <div class="project-content">
            <h3>{{ project.name }}</h3>
            <p class="stack">{{ project.stack }}</p>
            <p>{{ project.detail }}</p>
            <a :href="project.link" target="_blank" rel="noreferrer">View project</a>
          </div>
          <img
            v-if="project.image"
            class="project-image"
            :src="project.image"
            :alt="`${project.name} preview`"
            loading="lazy"
          />
        </article>
      </div>
    </section>
  </main>
</template>
