<script setup lang="ts">
import { ref } from 'vue'

const menuOpen = ref(false)
const showPhone = ref(false)

const closeMenu = () => {
  menuOpen.value = false
}
</script>

<template>
  <div class="app-shell">
    <div class="bg-shapes" aria-hidden="true">
      <span class="shape s1"></span>
      <span class="shape s2"></span>
      <span class="shape s3"></span>
      <span class="shape s4"></span>
      <span class="shape s5"></span>
    </div>

    <button class="menu-toggle" @click="menuOpen = !menuOpen" aria-label="Toggle menu">
      {{ menuOpen ? 'x' : '≡' }}
    </button>
    <aside class="side-menu" :class="{ open: menuOpen }">
      <RouterLink to="/" @click="closeMenu">Home</RouterLink>
      <RouterLink to="/experience" @click="closeMenu">About</RouterLink>
      <RouterLink to="/projects" @click="closeMenu">Projects</RouterLink>
      <RouterLink to="/contact" @click="closeMenu">Contact</RouterLink>
    </aside>

    <div class="quick-dock">
      <a href="https://www.linkedin.com/in/m-faizansaif/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M6.94 8.5a1.44 1.44 0 1 1 0-2.88 1.44 1.44 0 0 1 0 2.88ZM5.7 18.3h2.5V9.7H5.7v8.6Zm3.9-8.6h2.4v1.2h.03c.33-.63 1.15-1.3 2.37-1.3 2.54 0 3 1.67 3 3.85v4.85h-2.5v-4.3c0-1.02-.02-2.34-1.43-2.34-1.43 0-1.65 1.12-1.65 2.27v4.37H9.6V9.7Z"
          />
        </svg>
      </a>
      <a href="https://github.com/m-faizan07/" target="_blank" rel="noreferrer" aria-label="GitHub">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 3a9 9 0 0 0-2.85 17.53c.45.08.61-.2.61-.44v-1.55c-2.5.54-3.02-1.06-3.02-1.06-.41-1.03-1-1.3-1-1.3-.82-.55.06-.54.06-.54.9.06 1.38.93 1.38.93.8 1.37 2.1.97 2.62.74.08-.58.31-.97.56-1.2-2-.23-4.1-1-4.1-4.46 0-.98.35-1.78.92-2.4-.09-.23-.4-1.17.08-2.43 0 0 .76-.24 2.48.92a8.66 8.66 0 0 1 4.52 0c1.72-1.16 2.48-.92 2.48-.92.48 1.26.17 2.2.08 2.43.57.62.92 1.42.92 2.4 0 3.46-2.1 4.22-4.11 4.45.32.28.61.83.61 1.67v2.47c0 .24.16.52.62.43A9 9 0 0 0 12 3Z"
          />
        </svg>
      </a>
      <a href="mailto:muhammadfaizansaif5@gmail.com" aria-label="Email">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-11Zm1.8.3L12 12l7.2-5.2H4.8Zm14.7 1.9L12.44 13.8a.75.75 0 0 1-.88 0L4.5 8.7v8.8h15V8.7Z" />
        </svg>
      </a>
      <button type="button" aria-label="Phone" @click="showPhone = !showPhone">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M6.6 3.5h2.5c.4 0 .75.28.83.67l.56 2.8a.85.85 0 0 1-.24.78L8.98 9.54a13.3 13.3 0 0 0 5.48 5.48l1.8-1.77c.2-.2.5-.3.78-.24l2.8.56c.4.08.67.43.67.83v2.5c0 .47-.38.85-.85.85C10.53 18.75 5.25 13.47 5.25 4.35c0-.47.38-.85.85-.85Z"
          />
        </svg>
      </button>
      <p v-if="showPhone" class="phone-pop">+92 309 4555022</p>
    </div>

    <RouterView v-slot="{ Component, route }">
      <div class="route-stage">
        <Transition name="slide-left" mode="out-in">
          <component :is="Component" :key="route.fullPath" />
        </Transition>
      </div>
    </RouterView>
  </div>
</template>
