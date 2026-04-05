import { createRouter, createWebHistory } from 'vue-router'
import ContactView from '../views/ContactView.vue'
import ExperienceView from '../views/ExperienceView.vue'
import HomeView from '../views/HomeView.vue'
import ProjectsView from '../views/ProjectsView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/experience', name: 'experience', component: ExperienceView },
    { path: '/projects', name: 'projects', component: ProjectsView },
    { path: '/contact', name: 'contact', component: ContactView }
  ]
})

export default router
