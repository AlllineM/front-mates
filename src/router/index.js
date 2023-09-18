import Vue from 'vue'
import VueRouter from 'vue-router'
import store from '../store/index'

import Fact from '../views/aliker/Fact'
import Mates from '../views/aliker/Mates'
import Profile from '../views/aliker/Profile'
import Requests from '../views/aliker/Requests'
import MateCard from '../views/aliker/MateCard'
import Reg from '../views/welcome/Reg'
import Login from '../views/welcome/Login'
import AddFact from '../views/aliker/AddFact'
import Welcome from '../views/welcome/Welcome'
import Messages from '../views/aliker/Messages'
import StartPage from '../views/StartPage.vue'
import MyFacts from '../views/aliker/MyFacts.vue'
import MyReactions from '../views/aliker/MyReactions.vue'
import TelegramLogin from '../views/welcome/TelegramLogin.vue'

import Show from '../views/welcome/Show.vue'
import Agreement from '../views/welcome/Agreement.vue'
import Privacy from '../views/welcome/Privacy.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/start',
    component: StartPage,
    meta: {
      layout: 'empty-layout'
    }
  },
  {
    path: '/adv-start/:utm',
    component: StartPage,
    meta: {
      layout: 'empty-layout'
    }
  },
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
    path: '/telegram-login',
    component: TelegramLogin,
    meta: {
      layout: 'welcome-layout'
    }
  },
  {
    path: '/agreement',
    component: Agreement,
    meta: {
      layout: 'welcome-layout'
    }
  },
  {
    path: '/privacy',
    component: Privacy,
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
  },
  {
    path: '/messages',
    component: Messages,
    meta: {
      layout: 'aliker-layout',
      requiresAuth: true
    }
  },
  {
    path: '/my-facts',
    component: MyFacts,
    meta: {
      layout: 'aliker-layout',
      requiresAuth: true
    }
  },
  {
    path: '/my-reactions',
    component: MyReactions,
    meta: {
      layout: 'aliker-layout',
      requiresAuth: true
    }
  },
  {
    path: '/show',
    component: Show,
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
  if (to.query.utm_source) {
    let query = to.query
    let utmData = {
      utmSource: query.utm_source,
      utmMedium: query.utm_medium,
      utmCampaign: query.utm_campaign,
      utmTerm: query.utm_term,
      utmContent: query.utm_content,
      temporaryUserId: (+new Date()).toString(36)
    }
    console.log(utmData)
    localStorage.setItem('temporaryUserId', utmData.temporaryUserId)
    const str = JSON.stringify(utmData)
    Vue.prototype.axios.post(localStorage.getItem('url') + 'utmUser/create', str)
  }
  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (store.getters['auth/isLoggedIn']) {
      next()
      return
    }
    next('/start')
  } else {
    if (['/agreement', '/agreement/', '/privacy', '/privacy/'].includes(to.path)) {
      next()
      return
    }
    if (store.getters['auth/isLoggedIn']) {
      next('/fact')
      return
    }
    next()
  }
})

export default router
