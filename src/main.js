import Vue from 'vue'
import App from './App.vue'
import router from './router'

// Подключим файлы компонентов
import DefaultLayout from './layouts/Default'
import GreenLayout from './layouts/Green'
import RedLayout from './layouts/Red'

// И зарегестрируем их в нашем приложении
Vue.component('default-layout', DefaultLayout)
Vue.component('green-layout', GreenLayout)
Vue.component('red-layout', RedLayout)

Vue.config.productionTip = false

new Vue({
  router,
  render: h => h(App)
}).$mount('#app')
