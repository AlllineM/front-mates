const state = {
  guideMatesZindex: 2,
  guideAddFactZindex: 3,
  guideCurrentStep: 0
}

const getters = {
  guideCurrentStep: state => state.guideCurrentStep
}

const mutations = {
}

const actions = {
  nextGuideStep ({commit}, data) {
    return new Promise((resolve, reject) => {
      let guide = JSON.parse(localStorage.getItem('guide'))
      guide.currentStepNumber++
      localStorage.setItem('guide', JSON.stringify(guide))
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
