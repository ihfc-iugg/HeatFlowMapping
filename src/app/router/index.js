import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/shared/components/layout/DefaultLayout.vue')
  },
  {
    path: '/filter',
    name: 'Filter',
    component: () => import('@/shared/components/layout/FilterPanelLayout.vue')
  },
  {
    path: '/statistics',
    name: 'Statistics',
    component: () => import('@/shared/components/layout/StatisticsPanelLayout.vue')
  },
  {
    path: '/analysis',
    name: 'Analysis',
    component: () => import('@/shared/components/layout/AnalysisPanelLayout.vue')
  }
]

const router = createRouter({
  //   history: createWebHistory(process.env.BASE_URL),
  mode: 'history',
  base: import.meta.env.BASE_URL,
  routes
})

export default router
