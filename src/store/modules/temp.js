import axios from 'axios'

const state = {
  balance: 0
}

const getters = {}

const mutations = {
  SET_BALANCE (state, balance) {
    state.balance = balance
  }
}

const actions = {
  getBalance (context) {
    axios
      .get('https://localhost:8000/api/v.0/balance')
      .then(response => {
        context.commit('SET_BALANCE', response.data.records)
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
