import axios from 'axios'
import store from '../index'
import cookie from 'vue-cookies'

const state = {
  balance: 0,
  status: '',
  token: localStorage.getItem('token') || '',
  telegramToken: cookie.get('MOCKSESSID') || ''
}

const getters = {
  isLoggedIn: state => !!state.token,
  authStatus: state => state.status
}

const mutations = {
  SET_BALANCE (state, balance) {
    state.balance = balance
  },
  SET_TOKEN (state, token) {
    state.token = token
  },
  auth_request (state) {
    state.status = 'loading'
  },
  AUTH_SUCCESS (state, token) {
    console.log('qq')
    state.status = 'success'
    state.token = token
    console.log(store.getters.isLoggedIn)
  },
  auth_error (state) {
    state.status = 'error'
  },
  logout (state) {
    state.status = ''
    state.token = ''
  }
}

const actions = {
  getBalance (context) {
    axios.defaults.headers.common['Authorization'] = localStorage.getItem('token')
    axios
      .get(localStorage.getItem('url') + 'user/get/balance')
      .then(response => {
        context.commit('SET_BALANCE', response.data.result)
      })
  },
  registration ({commit}, data) {
    return new Promise((resolve, reject) => {
      axios
        .post(localStorage.getItem('url') + 'user/add', data)
        .then(response => {
          const token = response.data.result.token
          localStorage.setItem('token', token)
          axios.defaults.headers.common['Authorization'] = token
          commit('AUTH_SUCCESS', token)
          resolve(response)
        })
        .catch(err => {
          commit('auth_error', err)
          localStorage.removeItem('token')
          reject(err)
        })
    })
  },
  login ({commit}, data) {
    return new Promise((resolve, reject) => {
      axios
        .post(localStorage.getItem('url') + 'user/login', data)
        .then(response => {
          const token = response.data.result.token
          localStorage.setItem('token', token)
          axios.defaults.headers.common['Authorization'] = token
          commit('AUTH_SUCCESS', token)
          resolve(response)
        })
        .catch(err => {
          commit('auth_error', err)
          localStorage.removeItem('token')
          reject(err)
        })
    })
  },
  logout ({commit}) {
    return new Promise((resolve, reject) => {
      commit('logout')
      localStorage.removeItem('token')
      delete axios.defaults.headers.common['Authorization']
      resolve()
    })
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
