<template>
    <div id="start-page" class="columns is-centered">
        <div id="background" class="column is-10-tablet is-8-desktop is-7-widescreen">
            <div id="wrapper">
                <header>
                    <b-navbar type="is-light">
                        <template slot="brand">
                            <b-navbar-item @click=profile()>
                                <span class="material-icons green">person <button-component
                                    text="профиль"></button-component></span>
                            </b-navbar-item>
                        </template>
                    </b-navbar>
                </header>
                <div class="columns is-centered">
                    <div id="fact" class="fact column is-6-tablet is-6-desktop is-6-widescreen">
                        <div class="column has-text-right">
                            <b-collapse :open="true" aria-id="contentIdForA11y1">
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
                        <div class="box">
                            <div class="container">
                                <h4 class="subtitle has-text-centered">{{ fact.body }}</h4>
                            </div>
                        </div>

                        <div class="columns is-mobile">
                            <div class="column has-text-right is-outlined">
                                <b-button type="is-primary" class="is-medium" outlined @click="singUp">регистрация
                                </b-button>
                            </div>
                            <div class="column has-text-left">
                                <b-button type="is-primary" class="is-medium" outlined @click="singIn">вход</b-button>
                            </div>
                        </div>

                        <div class="columns is-mobile is-centered">
                            <div class="column is-11-mobile">
                                <b-collapse :open="true" aria-id="contentIdForA11y1">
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
                                            <b>Как пользоваться:</b> <br>
                                            <b-button class="hint-button" type="is-text" @click="mates">
                                                <span class="material-icons green">group</span>
                                            </b-button>
                                            - это мэтчи. Т.е список похожих на тебя людей. Ты можешь им
                                            написать.<br><br>
                                            <b>Чтобы мэтчи были точнее:</b><br>
                                            <b>-</b> Ставь больше оценок<br>
                                            <b>-</b> Пиши факты о себе
                                            <b-button class="hint-button" type="is-text" @click="addFact">
                                                <span class="material-icons blue">add_circle</span>
                                            </b-button>
                                        </div>
                                    </div>
                                </b-collapse>
                            </div>
                        </div>
                        <div class="columns is-mobile is-centered">
                            <div class="column is-11-mobile">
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

                        <modal v-show="showHint" @close="showHint = false">
                            <div class="content" v-html="this.text"></div>
                        </modal>
                    </div>
                </div>
            </div>
            <footer class="footer">
                <div class="container">
                    <div class="columns is-mobile">
                        <div class="column has-text-centered">
                            <b-button type="is-text" @click="fact">
                              <span class="material-icons blue">
                                  home <button-component text="домой"></button-component>
                            </span>
                            </b-button>
                        </div>

                        <div class="column has-text-centered">
                            <b-button type="is-text" @click="mates">
                               <span class="material-icons green">
                                  group <button-component text="мэтчи"></button-component>
                              </span>
                            </b-button>
                        </div>

                        <div class="column has-text-centered">
                            <b-button type="is-text" @click="addFact">
                                <span class="material-icons blue">
                                    add_circle <button-component text="добавить факт"></button-component>
                                </span>
                            </b-button>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    </div>
</template>

<script>
export default {
  name: 'start',
  data () {
    return {
      url: localStorage.getItem('url'),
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
      showModal: false,
      showHint: false,
      text: '',
      hints: true
    }
  },
  methods: {
    mates () {
      this.text = 'Чтобы посмотреть мэтчи, нужно зарегистрироваться'
      this.showHint = true
    },
    addFact () {
      this.text = 'Чобы добавить факт о себе, нужно зарегистрироваться'
      this.showHint = true
    },
    profile () {
      this.text = 'Для просмотра профиля нужно зарегистрироваться'
      this.showHint = true
    },
    rate (action) {
      if (this.doHint(action)) {
        return
      }
      this.facts = JSON.parse(localStorage.getItem('firstFacts'))
      this.facts[this.fact.id - 1].status = this.rateData[action].status
      localStorage.setItem('firstFacts', JSON.stringify(this.facts))
      if (this.facts[this.fact.id]) {
        this.fact = this.facts[this.fact.id]
      } else {
        this.fact.body = 'Чтобы видеть больше фактов, зарегистрируйся'
      }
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
    },
    singUp () {
      this.$router.push('reg')
    },
    setHints () {
      this.hints = {
        welcome: true,
        reg: true,
        like: true,
        same: true,
        dislike: true,
        skip: true,
        mates: true
      }
      localStorage.setItem('hints', JSON.stringify(this.hints))
      if (this.hints.welcome) {
        this.text = 'Привет) Это Алайкер, приложение для поиска своих, бета-версия.' + '<br>' +
            'Можешь понажимать на все подряд кнопки, а Алайкер подскажет, что здесь происходит'
        this.showHint = true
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
    onTelegramAuth (user) {
      alert('Logged in as ' + user.first_name + ' ' + user.last_name + ' (' + user.id + (user.username ? ', @' + user.username : '') + ')')
    }
  },
  mounted () {
    this.setHints()
    this.getFirstFacts()
    let recaptchaScript = document.createElement('script')
    recaptchaScript.setAttribute('src', 'https://telegram.org/js/telegram-widget.js?22')
    recaptchaScript.setAttribute('data-telegram-login', 'AlikerRu_bot')
    recaptchaScript.setAttribute('data-size', 'medium')
    recaptchaScript.setAttribute('data-onauth', 'onTelegramAuth(user)')
    recaptchaScript.setAttribute('data-request-access', 'write')
    document.head.appendChild(recaptchaScript)
    console.log(recaptchaScript)
  }
}
</script>

<style>
html, body, #start-page, #background, #empty-layout {
    height: 100%;
}

#start-page {
    background-image: url("../../static/img/fon.png");
}

#background {
    background: white;
    display: flex;
    flex-direction: column;
}

#wrapper {
    flex: 1 0 auto;
}

.footer {
    flex-shrink: 0;
    padding: 1.3rem;
    background-color: #f5f5f5;
}

.navbar-burger {
    display: none;
}
</style>
