import Vue from 'vue'
import VueRouter from 'vue-router'

import Page2 from '../views/Page2'
import Page3 from '../views/Page3'

Vue.use(VueRouter)

const routes = [
  {
    path: '/page2',
    name: 'Page2',
    component: Page2,
    // А вот это свойство как раз будет содержать название компонента-шаблона,
    // который мы хотим использовать для данной страницы
    meta: {
      layout: 'aliker-layout'
    }
  },
  {
    path: '/page3',
    name: 'Page3',
    component: Page3,
    meta: {
      layout: 'welcome-layout'
    }
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
