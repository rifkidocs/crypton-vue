import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'

// 1. Create pinia instance
export const pinia = createPinia()

// 2. Setup routes placeholder
const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: () => import('@/views/DashboardView.vue')
  },
  {
    path: '/coin/:id',
    name: 'coin-detail',
    component: () => import('@/views/CoinDetailView.vue'),
    props: true
  },
  {
    path: '/watchlist',
    name: 'watchlist',
    component: () => import('@/views/WatchlistView.vue')
  }
]

export const router = createRouter({
  history: createWebHistory(),
  routes
})
