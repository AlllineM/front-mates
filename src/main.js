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

import WelcomeLayout from './layouts/Welcome'
import AlikerLayout from './layouts/Aliker'

Vue.component('welcome-layout', WelcomeLayout)
Vue.component('aliker-layout', AlikerLayout)

Vue.use(Buefy)
Vue.use(VueAxios, axios)
Vue.use(VueRouter)
Vue.use(Vuelidate)

Vue.component('modal', {
  template: `
    <div class="modal is-active">
      <div class="modal-background"></div>
      <div class="modal-content">
        <div class="box"><slot></slot></div>
      </div>
      <button class="modal-close" @click="$emit('close')"></button>
    </div>
  `
})
Vue.component('hint', {
  props: ['text'],
  template: `
    <div class="modal is-active">
      <div class="modal-background"></div>
      <div class="modal-content">
        <div class="box">
          <div class="content">{{ text }}</div>
        </div>
      </div>
      <button class="modal-close" @click="$emit('close')"></button>
    </div>
  `
})
Vue.component('messagecount', {
  template: `
    <div>
       <svg id="circle-multiple" class="inline-svg-icon nav-icon">
        <use xlink:href="../static/img/icons/sprite.svg#circle-multiple"></use>
      </svg>
      <slot></slot>
      {{ messages }}
    </div>
  `,
  data () {
    return {
      url: localStorage.getItem('url'),
      messages: null
    }
  },
  methods: {
    getUnreadCount () {
      this.axios.defaults.headers.common['Authorization'] = localStorage.getItem('token')
      this.axios.get(this.url + 'message/get-unread-count')
        .then((response) => {
          this.messages = response.data.result
          console.log(this.messages)
        })
    }
  },
  mounted () {
    setInterval(() => {
      this.getUnreadCount()
    }, 5000)
  }
})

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
localStorage.setItem('url', 'http://back.672287-cr25966.tmweb.ru:8081/api/v.0/')
let hints = {
  welcome: true,
  like: true,
  same: true,
  next: true,
  mates: true
}
localStorage.setItem('hints', JSON.stringify(hints))
