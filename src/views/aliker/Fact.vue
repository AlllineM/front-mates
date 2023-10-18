<template>
    <div id="fact" class="fact">
        <div v-if="this.guide.currentStepNumber == 3" class="column">
            <div v-bind:style="{ zIndex: guideHeaderHintZindex }" class="notification">
                <div class="content">
                    <span v-html="this.guide.steps[this.guide.currentStepNumber].text"></span>
                </div>
            </div>
        </div>
        <br>
        <br>
        <div class="column has-text-right">
            <b-collapse :open="false" aria-id="contentIdForA11y1">
                <template #trigger="props">
                    <b-button type="is-text" aria-controls="contentIdForA11y1"
                              :aria-expanded="props.open">
                                    <span class="material-icons grey">
                                        <span v-if="props.open">close</span>
                                        <span v-else>help</span>
                                    </span>
                    </b-button>
                </template>
                <div class="notification">
                    <div class="content">
                        <span>Это факт, который написал о себе другой человек. Поставь оценку</span>
                    </div>
                </div>
            </b-collapse>
        </div>
        <div class="container">
            <div class="columns is-mobile">
                <div class="column has-text-centered">
                    <b-button type="is-text" @click="rate('dislike')">
                        <span class="material-icons red">thumb_down</span>
                    </b-button>
                </div>

                <div class="column has-text-centered">
                    <b-button type="is-text" @click="rate('same')">
                        <span class="material-icons gold">star</span>
                    </b-button>
                </div>

                <div class="column has-text-centered">
                    <b-button type="is-text" @click="rate('like')">
                        <span class="material-icons green">thumb_up</span>
                    </b-button>
                </div>

                <div class="column has-text-centered">
                    <b-button type="is-text" @click="rate('skip')">
                        <span class="material-icons blue">skip_next</span>
                    </b-button>
                </div>
            </div>
        </div>
        <br>
        <div class="box">
            <div class="container columns is-mobile">
                <div class="column has-text-centered is-four-fifths">
                    <h4 class="subtitle has-text-centered">{{ fact }}</h4>
                </div>
                <div class="column has-text-centered is-one-fifth-desktop">
                    <b-button v-if="this.hints.report" type="is-text" @click="report">
                        <span class="material-icons">report</span>
                    </b-button>
                    <a v-if="!this.hints.report" href="https://t.me/AlikerRu_bot" target="_blank">
                        <span class="material-icons grey">report</span>
                    </a>
                </div>
            </div>
        </div>
        <br>

        <div class="columns is-mobile is-centered">
            <div class="column is-11-mobile">
                <b-collapse :open="false" aria-id="contentIdForA11y1">
                    <template #trigger="props">
                        <b-button type="is-text" aria-controls="contentIdForA11y1" :aria-expanded="props.open">
                                            <span class="material-icons grey">
                                                <span v-if="props.open">close</span>
                                                <span v-else>help</span>
                                            </span>
                        </b-button>
                    </template>
                    <div class="notification">
                        <div class="content">
                            <b>Как пользоваться:</b> <br>
                            <b-button class="hint-button" type="is-text" @click="mates">
                                <span class="material-icons green">group</span>
                            </b-button>
                            - это мэтчи. Т.е список похожих на тебя людей. Ты можешь им написать.<br>
                            <b>Чтобы мэтчи были точнее:</b><br>
                            <b>-</b> Ставь больше оценок<br>
                            <b>-</b> Пиши факты о себе
                            <b-button class="hint-button" type="is-text" @click="addFact">
                                <span class="material-icons">add_circle</span>
                            </b-button><br>
                        </div>
                    </div>
                </b-collapse>
            </div>
        </div>
        <div class="columns is-mobile is-centered">
            <div class="column is-11-mobile">
                <b-collapse :open="false" aria-id="contentIdForA11y1">
                    <template #trigger="props">
                        <b-button type="is-text" aria-controls="contentIdForA11y1" :aria-expanded="props.open">
                                            <span class="material-icons grey">
                                                <span v-if="props.open">close</span>
                                                <span v-else>help</span>
                                            </span>
                        </b-button>
                    </template>
                    <div class="notification">
                        <div class="content">
                            <span class="hint-icon material-icons red">thumb_down</span>
                            <span>{{ this.rateData.dislike.hintText }}</span><br>
                            <span class="hint-icon material-icons gold">star</span>
                            <span>{{ this.rateData.same.hintText }}</span><br>
                            <span class="hint-icon material-icons green">thumb_up</span>
                            <span>{{ this.rateData.like.hintText }}</span><br>
                            <span class="hint-icon material-icons blue">skip_next</span>
                            <span>{{ this.rateData.skip.hintText }}</span><br>
                        </div>
                    </div>
                </b-collapse>
            </div>
        </div>

        <modal v-show="showModal" @close="showModal = false">
            <div class="content">
                Наябедничать модератору. Вы уверены?
                <button class="is-success">Да</button>
                <button class="is-danger">Нет</button>
            </div>
        </modal>

        <modal v-show="showHint" @close="showHint = false">
            <div class="content">{{ this.text }}</div>
        </modal>
    </div>
</template>

<script>
  export default {
    name: 'fact',
    data () {
      return {
        fact: null,
        url: localStorage.getItem('url'),
        postBody: {
          fact_id: null,
          status: null
        },
        rateData: {
          like: {
            status: 'LIKE',
            hintText: 'Лайк. Ставь эту оценку, если ты хотел бы общаться с человеком, который это написал'
          },
          same: {
            status: 'SAME',
            hintText: 'Ставь эту оценку, если ты можешь сказать про себя тоже самое. Старайся использовать эту кнопку, рекомендации будут точнее'
          },
          dislike: {
            status: 'DISLIKE',
            hintText: 'Не нравится. Ты не хотел бы общаться с человеком, который это написал или лайкнул'
          },
          skip: {
            status: 'SKIP',
            hintText: 'Пропустить, не ставить оценку'
          }
        },
        showModal: false,
        showHint: false,
        text: '',
        hints: JSON.parse(localStorage.getItem('hints')),
        guide: {
          currentStepNumber: 3,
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
              text: 'Теперь можно посмотреть мэтчи - список похожих на тебя людей. ' +
                  'Или написать о себе. Для этого нужно зарегистрироваться. '
            },
            {
              text: 'Отлично. Чтобы рекомендации были точнее, напиши любой факт о себе. Он будет анонимно показываться другим пользователям'
            }
          ]
        }
      }
    },
    methods: {
      doHint (action) {
        if (this.hints[action]) {
          this.text = this.rateData[action].hintText
          this.showHint = true
          this.hints[action] = false
          localStorage.setItem('hints', JSON.stringify(this.hints))
          return true
        } else {
          return false
        }
      },
      rate (action) {
        this.doHint(action)
        this.postBody.status = this.rateData[action].status
        this.sentReaction()
        this.getRundomFact()
      },
      getRundomFact () {
        this.axios.defaults.headers.common['Authorization'] = localStorage.getItem('token')
        this.axios.get(this.url + 'fact/get-random')
          .then((response) => {
            if (response.status === 200) {
              if (response.data.status === 200) {
                this.fact = response.data.result.body
                this.postBody.fact_id = response.data.result.id
              } else {
                if (response.data.status === 404) {
                  this.fact = 'Ты оценил все факты. Скоро появятся еще. Пока можешь посмотреть, сколько людей похожи на тебя, или написать факт о себе'
                }
              }
            } else {
              this.fact = 'Что-то пошло не так. Перезагрузите страницу'
            }
          })
      },
      sentReaction () {
        const str = JSON.stringify(this.postBody)
        this.axios.post(this.url + 'reaction/add', str)
      },
      mates () {
        this.$router.push('mates')
      },
      fact () {
        this.$router.push('fact')
      },
      addFact () {
        let guide = JSON.parse(localStorage.getItem('guide'))
        if (guide.currentStepNumber === 3) {
          guide.currentStepNumber++
          localStorage.setItem('guide', JSON.stringify(guide))
        }
        this.$router.push('add-fact')
      },
      report () {
        if (this.hints.report) {
          this.text = 'пожаловаться или задать вопрос'
          this.showHint = true
          this.hints.report = false
          localStorage.setItem('hints', JSON.stringify(this.hints))
        }
      }
    },
    mounted () {
      if (this.hints.welcome) {
        this.text = 'Привет) Это Алайкер, приложение для поиска друзей и знакомств. Бета-версия' + '<br>' +
            'Можешь понажимать на все подряд кнопки, а Алайкер подскажет, что здесь происходит'
        this.showHint = true
        this.hints.welcome = false
        localStorage.setItem('hints', JSON.stringify(this.hints))
      }
      this.getRundomFact()
      localStorage.setItem('guide', JSON.stringify(this.guide))
    },
    computed: {
      guideHeaderHintZindex: function () {
        if (this.guide.currentStepNumber === 3) {
          return 3
        } else {
          return 2
        }
      }
    }
  }
</script>

<style>
#fact:after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: black;
    z-index: 2;
    opacity: 0.7;
}
nav:after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: black;
    z-index: 2;
    opacity: 0.7;
}
</style>
