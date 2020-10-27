import axios from 'axios'

const state = {
  balance: 0,
  status: '',
  token: localStorage.getItem('token') || ''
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
  auth_success (state, token) {
    state.status = 'success'
    state.token = token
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
    /*
    axios
      .get('https://localhost:8000/api/v.0/balance')
      .then(response => {
        context.commit('SET_BALANCE', response.data.records)
      })
      */
  },
  registration (context, data) {
    axios
      .post(localStorage.getItem('url') + 'user/add', data)
      .then(response => {
        const token = response.data.result.token
        localStorage.setItem('token', token)
        this.http.defaults.headers.common['Authorization'] = token
        context.commit('auth_success', token)
      })
      .catch(err => {
        context.commit('auth_error', err)
        localStorage.removeItem('token')
      })
  },
  login (context, data) {
    axios
      .post(localStorage.getItem('url') + 'user/login', data)
      .then(response => {
        context.commit('SET_TOKEN', response.headers['Authorization'])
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
