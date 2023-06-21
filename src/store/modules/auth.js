import axios from 'axios'
import cookie from 'vue-cookies'

const state = {
  balance: 0,
  status: '',
  token: localStorage.getItem('token') || '',
  telegramToken: cookie.get('MOCKSESSID') || ''
}

const getters = {
  isLoggedIn: state => !!state.token || !!state.telegramToken,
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
    state.status = 'success'
    state.token = token
  },
  AUTH_ERROR (state) {
    state.status = 'error'
  },
  LOGOUT (state) {
    state.status = ''
    state.token = ''
  },
  LOGOUT_TELEGRAM (state) {
    state.status = ''
    state.telegramToken = ''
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
          commit('AUTH_ERROR', err)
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
          commit('AUTH_ERROR', err)
          localStorage.removeItem('token')
          reject(err)
        })
    })
  },
  loginFromTelegram ({commit}, data) {
    return new Promise((resolve, reject) => {
      axios
        .post(localStorage.getItem('url') + 'user/telegram-login', data)
        .then(response => {
          const token = response.data.result.token
          localStorage.setItem('token', token)
          axios.defaults.headers.common['Authorization'] = token
          commit('AUTH_SUCCESS', token)
          resolve(response)
        })
        .catch(err => {
          commit('AUTH_ERROR', err)
          localStorage.removeItem('token')
          reject(err)
        })
    })
  },
  logout ({commit}) {
    return new Promise((resolve, reject) => {
      if (state.token) {
        commit('LOGOUT')
        localStorage.removeItem('token')
        delete axios.defaults.headers.common['Authorization']
        resolve()
      }
      if (state.telegramToken) {
        commit('LOGOUT_TELEGRAM')
        cookie.remove('MOCKSESSID', {path: '/', domain: '.localhost'})
        delete axios.defaults.headers.common['Authorization']
        resolve()
      }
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
