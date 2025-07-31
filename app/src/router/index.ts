import type { RouteRecordRaw } from 'vue-router'
import { createRouter, createWebHashHistory, RouterView } from 'vue-router'

export const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: {
      name: 'flow',
    },
    meta: {
      display: 0,
    },
  },

  {
    path: '/home',
    component: RouterView,

    meta: {
      display: 1,
      header: true,
      title: '首页',
      icon: 'House',
    },
    children: [
      {
        path: '',
        name: 'home',
        meta: {
          title: '首页',
          display: 1,
          icon: 'House',
        },
        component: () => import('_v/home/index.vue'),
      },
    ],
  },

  {
    path: '/flow',
    name: 'flow',
    component: () => import('_v/flow/index.vue'),
  },

  {
    path: '/chat',
    name: 'chat',
    component: () => import('_v/chat/index.vue'),
  },

  {
    path: '/chat/simple',
    name: 'chat',
    component: () => import('_v/chat/simple.vue'),
  },

]

const router = createRouter({
  history: createWebHashHistory(`${import.meta.env.VITE_BASE_URL}/`),
  routes,
})

export default router
