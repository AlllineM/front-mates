import Vue from 'vue'
import Router from 'vue-router'
import Hello from '@/components/Hello'
import Fact from '@/components/Fact'

Vue.use(Router)

export default new Router({
  routes: [
    {
      path: '/',
      name: 'Hello',
      component: Hello
    },
    {
      path: '/fact',
      name: 'Fact',
      component: Fact
    }
  ]
})
