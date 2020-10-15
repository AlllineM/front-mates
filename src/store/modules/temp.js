import axios from 'axios'

const state = {
  balance: 0,
  token: null
}

const getters = {}

const mutations = {
  SET_BALANCE (state, balance) {
    state.balance = balance
  },
  SET_TOKEN (state, token) {
    state.token = token
  }
}

const actions = {
  getBalance (context) {
    axios
      .get('https://localhost:8000/api/v.0/balance')
      .then(response => {
        context.commit('SET_BALANCE', response.data.records)
      })
  },
  registration (context, data) {
    axios
      .post(localStorage.getItem('url') + 'user/add', data)
      .then(response => {
        context.commit('SET_TOKEN', response.data.records)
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
