import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

import Buefy from 'buefy'
import 'buefy/dist/buefy.css'
import axios from 'axios'
import VueAxios from 'vue-axios'
import VueRouter from 'vue-router'
import Vuelidate from 'vuelidate'

import './assets/css/main.css'

import WelcomeLayout from './layouts/Welcome'
import AlikerLayout from './layouts/Aliker'
import EmptyLayout from './layouts/Empty.vue'

import ModalComponent from './components/Modal'
import ButtonComponent from './components/ButtonComponent.vue'
import UnreadMessage from './components/UnreadMessage.vue'
import TelegramLoginComponent from './components/TelegramLoginComponent.vue'
import AgreementComponent from './components/AgreementComponent.vue'
import PrivacyComponent from './components/PrivacyComponent.vue'
import LegalComponent from './components/LegalComponent.vue'
import GuideComponent from './components/GuideComponent.vue'

localStorage.setItem('url', 'http://localhost:7777/api/v.0/')

Vue.component('welcome-layout', WelcomeLayout)
Vue.component('aliker-layout', AlikerLayout)
Vue.component('empty-layout', EmptyLayout)

Vue.component('modal', ModalComponent)
Vue.component('button-component', ButtonComponent)
Vue.component('telegram-login', TelegramLoginComponent)
Vue.component('unread-message', UnreadMessage)
Vue.component('agreement-component', AgreementComponent)
Vue.component('privacy-component', PrivacyComponent)
Vue.component('legal-component', LegalComponent)
Vue.component('guide', GuideComponent)

Vue.use(Buefy)
Vue.use(VueAxios, axios)
Vue.use(VueRouter)
Vue.use(Vuelidate)

Vue.config.productionTip = false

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
