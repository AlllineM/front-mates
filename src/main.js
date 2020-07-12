import Vue from 'vue'
import App from './App'
import Buefy from 'buefy'
import 'buefy/dist/buefy.css'
import axios from 'axios'
import VueAxios from 'vue-axios'
import VueRouter from 'vue-router'
import Vuex from 'vuex'
import Fact from './components/auth/Fact.vue'
import Mates from './components/auth/Mates.vue'
import Profile from './components/auth/Profile.vue'
import Reg from './components/guest/Reg.vue'
import Login from './components/guest/Login.vue'
import Welcome from './components/guest/Welcome.vue'
import AddFact from './components/auth/AddFact.vue'
import Requests from './components/auth/Requests.vue'
import MateCard from './components/auth/MateCard.vue'

Vue.use(Buefy)
Vue.use(VueAxios, axios)
Vue.use(VueRouter)
Vue.use(Vuex)

Vue.config.productionTip = false

const routes = [
  { path: '/fact', component: Fact, meta: {guest: true} },
  { path: '/mates', component: Mates, meta: {requiresAuth: true} },
  { path: '/profile', component: Profile, meta: {requiresAuth: true} },
  { path: '/reg', component: Reg, meta: {guest: true} },
  { path: '/login', component: Login, meta: {guest: true} },
  { path: '/welcome', component: Welcome, meta: {guest: true} },
  { path: '/add-fact', component: AddFact, meta: {requiresAuth: true} },
  { path: '/requests', component: Requests, meta: {requiresAuth: true} },
  { path: '/mate-card', component: MateCard, meta: {requiresAuth: true} }
]

const router = new VueRouter({
  routes
})

router.beforeEach((to, from, next) => {
  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (localStorage.getItem('jwt') == null) {
      next({
        path: '/welcome',
        params: { nextUrl: to.fullPath }
      })
    } else {
      let user = JSON.parse(localStorage.getItem('user'))
      if (to.matched.some(record => record.meta.is_admin)) {
        if (user.is_admin === 1) {
          next()
        } else {
          next({name: 'userboard'})
        }
      } else {
        next()
      }
    }
  } else if (to.matched.some(record => record.meta.guest)) {
    if (localStorage.getItem('jwt') == null) {
      next()
    } else {
      next({name: 'userboard'})
    }
  } else {
    next()
  }
})

new Vue({
  el: '#app',
  router,
  template: '<App/>',
  components: { App, Fact }
}).$mount('#app')
