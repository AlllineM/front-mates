<template>
    <div id="start-page" class="columns is-centered" v-bind:class="isBackgroundHidden">
        <div id="background" class="column is-10-tablet is-8-desktop is-7-widescreen">
            <header id="header">
                <b-navbar type="is-dark" class="is-centered" v-bind:class="isBackgroundHidden">
                    <template slot="brand">
                        <b-navbar-item @click="fact">
                            <span class="material-icons">home <button-component text="домой"></button-component></span>
                        </b-navbar-item>
                        <b-navbar-item @click="mates">
                            <span class="material-icons green">group <button-component text="мэтчи"></button-component></span>
                        </b-navbar-item>
                        <b-navbar-item @click="addFact">
                            <span class="material-icons">add_circle <button-component text="добавить факт"></button-component></span>
                        </b-navbar-item>

                        <b-navbar-item @click="messages">
                            <span class="material-icons">chat  <button-component text="сообщения"></button-component></span>
                        </b-navbar-item>
                        <b-navbar-item @click="profile">
                            <span class="material-icons">person <button-component text="профиль"></button-component></span>
                        </b-navbar-item>
                    </template>
                </b-navbar>
            </header>
            <br>
            <br>
            <br>
            <div id="main-content" class="columns is-centered">
                <div id="fact" v-bind:style="{ zIndex: guideHintZindex }" class="fact column is-6-tablet is-6-desktop is-6-widescreen">
                    <div v-if="this.$store.state.guide.currentStep >= 0 && this.$store.state.guide.currentStep <= 1 && (this.guide && this.guide.steps[this.$store.state.guide.currentStep] && this.guide.steps[this.$store.state.guide.currentStep].text)" class="column">
                        <div class="notification">
                            <div class="content">
                                <span v-html="this.guide.steps[this.$store.state.guide.currentStep].text"></span>
                            </div>
                        </div>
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
                    <div class="box">
                        <div class="container">
                            <h4 class="subtitle has-text-centered">{{ fact.body }}</h4>
                        </div>
                    </div>
                </div>
            </div>
            <div class="columns is-centered">
                <div id="registration" v-bind:style="{ zIndex: guideRegHintZindex }" class="fact column is-6-tablet is-6-desktop is-6-widescreen">
                    <div v-if="this.$store.state.guide.currentStep === 2 && (this.guide && this.guide.steps[this.$store.state.guide.currentStep] && this.guide.steps[this.$store.state.guide.currentStep].text)" class="column">
                        <div class="notification">
                            <div class="content">
                                <span v-html="this.guide.steps[this.$store.state.guide.currentStep].text"></span>
                            </div>
                        </div>
                    </div>
                    <div class="columns is-mobile">
                        <div class="column has-text-centered is-outlined">
                            <telegram-login></telegram-login>
                        </div>
                    </div>
                    <div class="columns is-mobile">
                        <div class="column has-text-right is-outlined squashed">
                            <b-button type="is-success" outlined @click="singUp">регистрация</b-button>
                        </div>
                        <div class="column has-text-left squashed">
                            <b-button type="is-success" outlined @click="singIn">вход</b-button>
                        </div>
                    </div>
                    <div class="columns is-mobile">
                        <div class="column has-text-centered squashed legal">
                            <span>
                                продолжая пользоваться сайтом вы соглашаетесь с
                                <a @click="showAgreement">пользовательским соглашением</a> и
                                <a @click="showPrivacy">политикой конфиденциальности</a>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <modal v-show="showWelcomeModal" @close="showWelcomeModal = false">
            <div class="content">
                <div class="columns is-mobile">
                    <div class="column">
                        <span>Привет. Это Алайкер — приложение для поиска друзей и знакомств. Бета версия </span>
                    </div>
                </div>
                <div class="columns is-mobile">
                    <div class="column has-text-centered is-outlined">
                        <b-button type="is-success" outlined @click="showWelcomeModal = false">Начать обучение</b-button>
                    </div>
                </div>
            </div>
        </modal>
        <modal v-show="showHint" @close="showHint = false">
            <div class="content" v-html="this.text"></div>
        </modal>
        <modal v-show="showAgreementModal" @close="showAgreementModal = false">
            <agreement-component></agreement-component>
        </modal>
        <modal v-show="showPrivacyModal" @close="showPrivacyModal = false">
            <privacy-component></privacy-component>
        </modal>
    </div>
</template>

<script>
export default {
  name: 'start',
  data () {
    return {
      url: localStorage.getItem('url'),
      temporaryUserId: localStorage.getItem('temporaryUserId'),
      fact: null,
      facts: null,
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
      guide: {
        steps: [
          {
            // 0
            text:
                '<b>Шаг 1 из 9</b>' +
                '<br><br>' +
                'Это — факт, который написал о себе другой человек. ' +
                'Ты можешь оценить факт. На основе оценок Алайкер порекомендует тебе подходящих людей ' +
                '<br><br>' +
                '<b>Поставь любую оценку</b>'
          },
          {
            // 1
            progress: 7,
            text:
                '<b>Шаг 2 из 9</b>' +
                '<br><br>' +
                'Отлично, <b>oцени еще 7 фактов</b>'
          },
          {
            // 2
            progress: 2,
            text:
                '<b>Шаг 3 из 9</b>' +
                '<br><br>' +
                'Теперь можно написать о себе или получить мэтчи - список похожих на тебя людей. Для этого нужно <b>зарегистрироваться</b>. '
          },
          {
            // 3
            text:
                '<b>Шаг 4 из 9</b>' +
                '<br><br>' +
                'Отлично. Чтобы рекомендации были точнее, <b>напиши</b> любой <b>факт о себе</b>. Он будет анонимно показываться другим пользователям'
          },
          {
            // 4
            text:
                '<b>Шаг 5 из 9</b>' +
                '<br><br>' +
                '<b>Добавь факт</b>'
          },
          {
            // 5
            text:
                '<b>Шаг 6 из 9</b>' +
                '<br><br>' +
                'Теперь можно <b>посмотреть мэтчи</b> - список похожих на тебя людей'
          },
          {
            // 6
            text:
                '<b>Шаг 7 из 9</b>' +
                '<br><br>' +
                'Это список похожих на тебя людей. <b>Кликни на ник</b>, чтобы посмотреть, что у вас общего'
          },
          {
            // 7
            text:
                '<b>Шаг 8 из 9</b>' +
                '<br><br>' +
                'Здесь отображаются только факты, которые вы оценили одинаково.' +
                '<br>' +
                'Совпадения можно использовать, как зацепки для начала диалога) <b>Нажми</b> вверху <b>«написать»</b>, чтобы посмотреть чат'
          },
          {
            // 8
            text:
                '<b>Шаг 9 из 9</b>' +
                '<br><br>' +
                'Если тебе кто-то напишет личное сообщение, уведомление придет в телеграм.' +
                '<br>' +
                'Пока у тебя мало мэтчей. Чтобы их стало больше, ставь оценки и пиши о себе' +
                '<br><br>' +
                'Отлично, обучение закончено. <b>Нажми</b> наверху <b>"домой"</b>'
          }
        ]
      },
      showModal: false,
      showHint: false,
      showWelcomeModal: false,
      showAgreementModal: false,
      showPrivacyModal: false,
      text: '',
      hints: true
    }
  },
  methods: {
    mates () {
      this.text = 'Чтобы посмотреть мэтчи, нужно зарегистрироваться'
      this.showHint = true
      this.sendLog('start/mates')
    },
    addFact () {
      this.text = 'Чобы добавить факт о себе, нужно зарегистрироваться'
      this.showHint = true
      this.sendLog('start/addFact')
    },
    messages () {
      this.text = 'Чтобы писать личные сообщения, нужно зарегистрироваться'
      this.showHint = true
      this.sendLog('start/messages')
    },
    profile () {
      this.text = 'Для просмотра профиля нужно зарегистрироваться'
      this.showHint = true
      this.sendLog('start/profile')
    },
    nextStep () {
      this.$store.dispatch('guide/nextStep')
    },
    processGuide () {
      let currentStep = this.guide.steps[this.$store.state.guide.currentStep]
      switch (this.$store.state.guide.currentStep) {
        case 0:
          this.nextStep()
          break
        case 1:
          if (currentStep.progress > 1) {
            currentStep.progress--
            currentStep.text =
                '<b>Шаг 2 из 9</b>' +
                '<br><br>' +
                'Отлично, <b>oцени еще ' + currentStep.progress + ' фактов</b>'
            this.guide.steps[this.$store.state.guide.currentStep] = currentStep
          } else {
            this.nextStep()
          }
          break
        case 2:
          this.nextStep()
          break
      }
    },
    rate (action) {
      this.doHint(action)
      if (this.$store.state.guide.currentStep <= 2) {
        this.processGuide()
      }
      this.facts = JSON.parse(localStorage.getItem('firstFacts'))
      this.facts[this.fact.id - 1].status = this.rateData[action].status
      localStorage.setItem('firstFacts', JSON.stringify(this.facts))
      if (this.facts[this.fact.id]) {
        this.fact = this.facts[this.fact.id]
      } else {
        this.fact.body = 'Чтобы видеть больше фактов, зарегистрируйся'
      }
      this.sendLog('start/' + action)
    },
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
    singIn () {
      this.$router.push('login')
      this.sendLog('start/login')
      if (this.$store.state.guide.currentStep === 2) {
        this.processGuide()
      }
    },
    singUp () {
      this.$router.push('reg')
      this.sendLog('start/reg')
      if (this.$store.state.guide.currentStep === 2) {
        this.processGuide()
      }
    },
    setHints () {
      this.hints = {
        welcome: true,
        reg: true,
        like: true,
        same: true,
        dislike: true,
        skip: true,
        mates: true,
        report: true
      }
      localStorage.setItem('hints', JSON.stringify(this.hints))
      if (this.hints.welcome) {
        this.showWelcomeModal = true
        this.hints.welcome = false
        localStorage.setItem('hints', JSON.stringify(this.hints))
      }
    },
    getFirstFacts () {
      this.axios.get(this.url + 'fact/get/first')
        .then((response) => {
          if (response.status === 200) {
            if (response.data.status === 200) {
              localStorage.setItem('firstFacts', JSON.stringify(response.data.result))
              if (!response.data.result[0].status) {
                this.fact = response.data.result[0]
              }
            } else {
              if (response.data.status === 404) {
                this.fact = 'Что-то пошло не так. Перезагрузите страницу'
              }
            }
          } else {
            this.fact = 'Что-то пошло не так. Перезагрузите страницу'
          }
        })
    },
    calculateScreenHeight () {
      let mainContent = document.getElementById('main-content')
      let screenHeight = window.innerHeight
      let headerHeight = document.getElementById('header').offsetHeight
      mainContent.style['max-height'] = (screenHeight - headerHeight) + 'px'
      mainContent.style['overflow-y'] = 'auto'
    },
    showAgreement () {
      this.showAgreementModal = true
    },
    showPrivacy () {
      this.showPrivacyModal = true
    },
    sendLog (action) {
      let logData = {
        temporaryUserId: this.temporaryUserId,
        action: action
      }
      this.axios.post(localStorage.getItem('url') + 'log/create', JSON.stringify(logData))
    },
    setGuide () {
      if (this.$store.state.guide.currentStep === 0) {
        localStorage.setItem('guide', JSON.stringify(this.guide))
      } else {
        document.documentElement.style.cssText = '--zIndexVar: 3'
      }
    }
  },
  computed: {
    guideHintZindex: function () {
      if (this.$store.state.guide.currentStep >= 0 && this.$store.state.guide.currentStep <= 1) {
        return 3
      } else {
        return 2
      }
    },
    guideRegHintZindex: function () {
      if (this.$store.state.guide.currentStep === 2) {
        return 3
      } else {
        return 2
      }
    },
    isBackgroundHidden: function () {
      let currentStep = this.$store.state.guide.currentStep
      if (currentStep >= 0 && currentStep < 3) {
        return 'hiddenBackgound'
      } else {
        return ''
      }
    }
  },
  mounted () {
    this.setHints()
    this.getFirstFacts()
    this.sendLog('start')
    this.setGuide()
    console.log(this.$store.state.guide.currentStep)
    this.calculateScreenHeight()
  }
}
</script>

<style>
html, body, #start-page, #background{
    height: 100%;
}

#start-page {
    background-image: url("../../static/img/fon.png");
}

#background {
    background: white;
}

.navbar-burger {
    display: none;
}

.squashed {
    padding-bottom: 0px;
    padding-top: 0px;
    font-size: small;
}

.legal {
    margin-right: 5px;
    margin-left: 5px;
}

#fact {
    background: white;
    position: relative;
}
#registration {
    background: white;
    position: relative;
}
</style>
