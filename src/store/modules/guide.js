const state = {
  guideMatesZindex: 2,
  guideAddFactZindex: 3,
  currentStep: 0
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
      let guide = JSON.parse(localStorage.getItem('guide'))
      guide.currentStepNumber++
      localStorage.setItem('guide', JSON.stringify(guide))
      commit('NEXT_STEP')
      resolve()
    })
  },
  getAddFactZindex ({commit}, data) {
    return state.currentStep === 3 ? 3 : 2
  },
  getMatesZindex ({commit}, data) {
    return state.currentStep === 4 ? 3 : 2
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
