<template>
    <div id="guide">
        <div v-if="this.guide.currentStepNumber >= 0 && this.guide.currentStepNumber <= 1" class="column">
            <div class="notification">
                <div class="content">
                    <span v-html="this.guide.steps[this.guide.currentStepNumber].text"></span>
                </div>
            </div>
        </div>
        <div v-if="this.guide.currentStepNumber === 2" class="column">
            <div class="notification">
                <div class="content">
                    <span v-html="this.guide.steps[this.guide.currentStepNumber].text"></span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
  data () {
    return {
      guide: {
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
      this.guide.currentStepNumber++
      localStorage.setItem('guide', JSON.stringify(this.guide))
      this.sendLog('start/guide/step_' + this.guide.currentStepNumber)
    },
    processGuide () {
      console.log(this.guide.currentStepNumber)
      let currentStep = this.guide.steps[this.guide.currentStepNumber]
      switch (this.guide.currentStepNumber) {
        case 0:
          this.nextStep()
          break
        case 1:
          if (currentStep.progress > 1) {
            currentStep.progress--
            currentStep.text = 'Отлично, <b>oцени еще ' + currentStep.progress + ' фактов</b>'
            this.guide.steps[this.guide.currentStepNumber] = currentStep
          } else {
            this.nextStep()
          }
          break
        case 2:
          this.nextStep()
          break
      }
      console.log(this.guide.currentStepNumber)
    }
  },
  computed: {
    guideHintZindex: function () {
      if (this.guide.currentStepNumber >= 0 && this.guide.currentStepNumber <= 1) {
        return 3
      } else {
        return 2
      }
    },
    guideRegHintZindex: function () {
      if (this.guide.currentStepNumber >= 2) {
        return 3
      } else {
        return 2
      }
    }
  },
  mounted () {
  }
}
</script>
