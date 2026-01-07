import Home from '@/pages/Home.vue'
import ActiveTodos from '@/pages/ActiveTodos.vue'
import { createRouter, createWebHistory } from 'vue-router'
import CompletedTodos from '@/pages/CompletedTodos.vue'
import Chart from '@/pages/Chart.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: Home },
    { path: '/active', component: ActiveTodos },
    { path: '/completed', component: CompletedTodos },
    { path: '/chart', component: Chart },
  ],
})

export default router
