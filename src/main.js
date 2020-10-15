import Vue from 'vue'
import App from './App'
import store from './store'

import Buefy from 'buefy'
import 'buefy/dist/buefy.css'
import axios from 'axios'
import VueAxios from 'vue-axios'
import VueRouter from 'vue-router'

import Fact from './components/Fact.vue'
import Mates from './components/Mates.vue'
import Profile from './components/Profile.vue'
import Reg from './components/Reg.vue'
import Login from './components/Login.vue'
import Welcome from './components/Welcome.vue'
import AddFact from './components/AddFact.vue'
import Requests from './components/Requests.vue'
import MateCard from './components/MateCard.vue'

Vue.use(Buefy)
Vue.use(VueAxios, axios)
Vue.use(VueRouter)

const routes = [
  { path: '/fact', component: Fact },
  { path: '/mates', component: Mates },
  { path: '/profile', component: Profile },
  { path: '/reg', component: Reg },
  { path: '/login', component: Login },
  { path: '/welcome', component: Welcome },
  { path: '/add-fact', component: AddFact },
  { path: '/requests', component: Requests },
  { path: '/mate-card', component: MateCard }
]

const router = new VueRouter({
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
