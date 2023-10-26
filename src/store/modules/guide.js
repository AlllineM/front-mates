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
  nextStep ({commit}, data) {
    return new Promise((resolve, reject) => {
      let currentStep = JSON.parse(localStorage.getItem('guideCurrentStep'))
      currentStep++
      localStorage.setItem('guideCurrentStep', JSON.stringify(currentStep))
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
