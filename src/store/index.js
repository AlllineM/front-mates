import Vue from 'vue'
import Vuex from 'vuex'

import auth from './modules/auth'
import guide from './modules/guide'

Vue.use(Vuex)

export default new Vuex.Store({
  modules: {
    auth,
    guide
  }
})
