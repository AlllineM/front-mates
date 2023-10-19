<template>
    <div id="guide">
        <div v-if="this.guideData.currentStepNumber >= 0 && this.guideData.currentStepNumber <= 1" class="column">
            <div class="notification">
                <div class="content">
                    <span v-html="this.guideData.steps[this.guideData.currentStepNumber].text"></span>
                </div>
            </div>
        </div>
        <div v-if="this.guideData.currentStepNumber === 2" class="column">
            <div class="notification">
                <div class="content">
                    <span v-html="this.guideData.steps[this.guideData.currentStepNumber].text"></span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
  data () {
    return {
      guideData: {
        currentStepNumber: 0,
        steps: [
          {
            text: 'Это — факт, который написал о себе другой человек. ' +
                'Ты можешь оценить факт. На основе оценок Алайкер порекомендует тебе подходящих людей ' +
                '<br><br>' +
                '<b>Поставь любую оценку</b>'
          },
          {
            progress: 7,
            text: 'Отлично, <b>oцени еще 7 фактов</b>'
          },
          {
            text: 'Теперь можно написать о себе или получить мэтчи - список похожих на тебя людей. Для этого нужно зарегистрироваться. '
          },
          {
            text: 'Отлично. Чтобы рекомендации были точнее, напиши любой факт о себе. Он будет анонимно показываться другим пользователям'
          }
        ]
      }
    }
  },
  methods: {
    nextStep () {
      this.guideData.currentStepNumber++
      localStorage.setItem('guide', JSON.stringify(this.guideData))
      this.sendLog('start/guide/step_' + this.guideData.currentStepNumber)
    },
    processGuide () {
      console.log(this.guideData.currentStepNumber)
      let currentStep = this.guideData.steps[this.guideData.currentStepNumber]
      switch (this.guideData.currentStepNumber) {
        case 0:
          this.nextStep()
          break
        case 1:
          if (currentStep.progress > 1) {
            currentStep.progress--
            currentStep.text = 'Отлично, <b>oцени еще ' + currentStep.progress + ' фактов</b>'
            this.guideData.steps[this.guideData.currentStepNumber] = currentStep
          } else {
            this.nextStep()
          }
          break
        case 2:
          this.nextStep()
          break
      }
      console.log(this.guideData.currentStepNumber)
    }
  },
  computed: {
    guideHintZindex: function () {
      if (this.guideData.currentStepNumber >= 0 && this.guideData.currentStepNumber <= 1) {
        return 3
      } else {
        return 2
      }
    },
    guideRegHintZindex: function () {
      if (this.guideData.currentStepNumber >= 2) {
        return 3
      } else {
        return 2
      }
    }
  },
  mounted () {
    console.log(this.guideData.currentStepNumber)
  }
}
</script>
