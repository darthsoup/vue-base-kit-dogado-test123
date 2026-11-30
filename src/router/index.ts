import { createRouter, createWebHistory } from 'vue-router'

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: () => import('../views/HomeView.vue') },
    { path: '/hosting', component: () => import('../views/HostingView.vue') },
    { path: '/domains', component: () => import('../views/DomainsView.vue') },
    { path: '/email', component: () => import('../views/EmailView.vue') },
    { path: '/push', component: () => import('../views/PushView.vue') },
  ],
})
