import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

import Buefy from 'buefy'
import 'buefy/dist/buefy.css'
import axios from 'axios'
import VueAxios from 'vue-axios'
import VueRouter from 'vue-router'

import DefaultLayout from './layouts/Default'
import GreenLayout from './layouts/Green'
import RedLayout from './layouts/Red'
import WelcomeLayout from './layouts/Welcome'
import AlikerLayout from './layouts/Aliker'

Vue.component('default-layout', DefaultLayout)
Vue.component('green-layout', GreenLayout)
Vue.component('red-layout', RedLayout)
Vue.component('welcome-layout', WelcomeLayout)
Vue.component('aliker-layout', AlikerLayout)

Vue.use(Buefy)
Vue.use(VueAxios, axios)
Vue.use(VueRouter)

Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
