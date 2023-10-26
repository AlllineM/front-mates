import axios from 'axios'

const state = {
  currentStep: JSON.parse(localStorage.getItem('guideCurrentStep')) || 0
}

const getters = {
  guideCurrentStep: state => state.guideCurrentStep
}

const mutations = {
  NEXT_STEP (state) {
    state.currentStep = state.currentStep + 1
  }
}

const actions = {
  nextStep ({commit}, action) {
    return new Promise((resolve, reject) => {
      let currentStep = JSON.parse(localStorage.getItem('guideCurrentStep'))
      currentStep++
      localStorage.setItem('guideCurrentStep', JSON.stringify(currentStep))
      if (action) {
        let logData = {
          action: action
        }
        axios.post(localStorage.getItem('url') + 'log/create', JSON.stringify(logData))
      }
      commit('NEXT_STEP')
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
