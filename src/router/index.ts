import { createRouter, createWebHistory } from 'vue-router'

import CounterDashboard from '@/views/counterDashboard.vue'
import about from '@/views/about.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Dashboard',
      component: CounterDashboard,
    },
    {
      path: '/about',
      name: 'about',
      component: about,
    }
  ],
})

export default router
