import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

import Buefy from 'buefy'
import 'buefy/dist/buefy.css'
import axios from 'axios'
import VueAxios from 'vue-axios'
import VueRouter from 'vue-router'

import WelcomeLayout from './layouts/Welcome'
import AlikerLayout from './layouts/Aliker'

Vue.component('welcome-layout', WelcomeLayout)
Vue.component('aliker-layout', AlikerLayout)

Vue.use(Buefy)
Vue.use(VueAxios, axios)
Vue.use(VueRouter)

Vue.config.productionTip = false

Vue.component('icon-button', {
  data: function () {
    return {
      count: 0
    }
  },
  template: '<button v-on:click="count++">Счётчик кликов — {{ count }}</button>'
})

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')

Vue.prototype.$axios = axios
const token = localStorage.getItem('token')
if (token) {
  Vue.prototype.$axios.defaults.headers.common['Authorization'] = token
}
localStorage.setItem('url', 'https://localhost:8000/api/v.0/')
