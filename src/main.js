import Vue from 'vue'
import App from './App'
import Buefy from 'buefy'
import 'buefy/dist/buefy.css'
import axios from 'axios'
import VueAxios from 'vue-axios'
import VueRouter from 'vue-router'
import Fact from './components/Fact.vue'
import Mates from './components/Mates.vue'
import Profile from './components/Profile.vue'

Vue.use(Buefy)
Vue.use(VueAxios, axios)
Vue.use(VueRouter)

Vue.config.productionTip = false

const routes = [
  { path: '/fact', component: Fact },
  { path: '/mates', component: Mates },
  { path: '/profile', component: Profile }
]

const router = new VueRouter({
  routes
})

new Vue({
  el: '#app',
  router,
  template: '<App/>',
  components: { App, Fact }
}).$mount('#app')
