import Vue from 'vue'
import App from './App'
import store from './store'

import Buefy from 'buefy'
import 'buefy/dist/buefy.css'
import axios from 'axios'
import VueAxios from 'vue-axios'
import VueRouter from 'vue-router'

import AlikerLayout from './layouts/Aliker'
import WelcomeLayout from './layouts/Welcome'

import Fact from './components/Fact.vue'
import Mates from './components/Mates.vue'
import Profile from './components/Profile.vue'
import Reg from './components/Reg.vue'
import Login from './components/Login.vue'
import Welcome from './layouts/Welcome.vue'
import AddFact from './components/AddFact.vue'
import Requests from './components/Requests.vue'
import MateCard from './components/MateCard.vue'

Vue.use(Buefy)
Vue.use(VueAxios, axios)
Vue.use(VueRouter)

Vue.component('alikerlayout', AlikerLayout)
Vue.component('welcome-layout', WelcomeLayout)

const routes = [
  {
    path: '/fact',
    component: Fact,
    meta: {
      // layout: 'aliker-layout',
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
    path: '/reg',
    component: Reg,
    meta: {
      layout: 'aliker-layout',
      requiresAuth: true
    }
  },
  {
    path: '/login',
    component: Login
  },
  {
    path: '/welcome',
    component: Welcome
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
  }
]

const router = new VueRouter({
  mode: 'history',
  routes
})

new Vue({
  el: '#app',
  router,
  store,
  template: '<App/>',
  components: { App, Fact }
}).$mount('#app')

Vue.prototype.$axios = axios
const token = localStorage.getItem('token')
if (token) {
  Vue.prototype.$axios.defaults.headers.common['Authorization'] = token
}
localStorage.setItem('url', 'https://localhost:8000/api/v.0/')
