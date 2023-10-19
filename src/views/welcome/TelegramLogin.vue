<template>
    <div>
        <modal v-bind:text="this.text" v-show="showModal" @close="showModal = false"></modal>
    </div>
</template>

<script>
  export default {
    data () {
      return {
        text: null,
        showModal: false,
        token: null
      }
    },
    methods: {
      sendLog (action) {
        let logData = {
          temporaryUserId: localStorage.getItem('temporaryUserId'),
          action: action
        }
        this.axios.post(localStorage.getItem('url') + 'log/create', JSON.stringify(logData))
      },
      nextGuideStep () {
        let currentStep = this.guide.steps[this.guide.currentStepNumber]
        switch (this.guide.currentStepNumber) {
          case 0:
            this.guide.currentStepNumber++
            break
          case 1:
            if (currentStep.progress > 1) {
              currentStep.progress--
              currentStep.text = 'Отлично, <b>oцени еще ' + currentStep.progress + ' фактов</b>'
              this.guide.steps[this.guide.currentStepNumber] = currentStep
            } else {
              this.guide.currentStepNumber++
              localStorage.setItem('guide', JSON.stringify(this.guide))
            }
            break
          case 2:
            this.guide.currentStepNumber++
            localStorage.setItem('guide', JSON.stringify(this.guide))
            break
        }
        this.sendLog('start/guide/step_' + this.guide.currentStepNumber)
      }
    },
    mounted () {
      this.$store.dispatch('auth/telegramLogin')
        .then(() => this.$router.push('/fact'))
        .catch((error) => {
          this.text = error
          this.showModal = true
          this.$router.push('fact')
        })
      this.sendLog('telegramLogin/login')
        if (this.guide.currentStepNumber === 2) {
            this.nextGuideStep()
        }
    }
  }
</script>
