import Vue from 'vue'
import VueRouter from 'vue-router'

import Page2 from '../views/Page2'
import Page3 from '../views/Page3'
import Fact from '../views/Fact'

Vue.use(VueRouter)

const routes = [
  {
    path: '/fact',
    component: Fact,
    meta: {
      layout: 'aliker-layout',
      requiresAuth: true
    }
  },
  {
    path: '/page2',
    name: 'Page2',
    component: Page2,
    meta: {
      layout: 'aliker-layout'
    }
  },
  {
    path: '/page3',
    name: 'Page3',
    component: Page3,
    meta: {
      layout: 'welcome-layout'
    }
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
