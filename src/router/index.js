import Vue from 'vue'
import VueRouter from 'vue-router'
import store from '../store/index'

import Fact from '../views/Fact'
import Mates from '../views/Mates'
import Profile from '../views/Profile'
import Requests from '../views/Requests'
import MateCard from '../views/MateCard'
import Reg from '../views/Reg'
import Login from '../views/Login'
import AddFact from '../views/AddFact'
import Welcome from '../views/welcome/Welcome'

Vue.use(VueRouter)

const routes = [
  {
    path: '/welcome',
    component: Welcome,
    meta: {
      layout: 'welcome-layout'
    }
  },
  {
    path: '/reg',
    component: Reg,
    meta: {
      layout: 'welcome-layout'
    }
  },
  {
    path: '/login',
    component: Login,
    meta: {
      layout: 'welcome-layout'
    }
  },
  {
    path: '/fact',
    component: Fact,
    meta: {
      layout: 'aliker-layout',
      requiresAuth: true
    }
  },
  {
    path: '/',
    component: Fact,
    meta: {
      layout: 'aliker-layout',
      requiresAuth: true
    }
  },
  {
    path: '/mates',
    component: Mates,
    meta: {
      layout: 'aliker-layout',
      requiresAuth: true
    }
  },
  {
    path: '/profile',
    component: Profile,
    meta: {
      layout: 'aliker-layout',
      requiresAuth: true
    }
  },
  {
    path: '/requests',
    component: Requests,
    meta: {
      layout: 'aliker-layout',
      requiresAuth: true
    }
  },
  {
    path: '/mate-card',
    component: MateCard,
    meta: {
      layout: 'aliker-layout',
      requiresAuth: true
    }
  },
  {
    path: '/add-fact',
    component: AddFact,
    meta: {
      layout: 'aliker-layout',
      requiresAuth: true
    }
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

router.beforeEach((to, from, next) => {
  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (store.getters['auth/isLoggedIn']) {
      next()
      return
    }
    next('/welcome')
  } else {
    if (to.path === 'welcome') {
      if (store.getters['auth/isLoggedIn']) {
        next('/fact')
      }
    }
    next()
  }
})

export default router
