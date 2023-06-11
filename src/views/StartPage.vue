<template>
  <div id="start-page">
    <div id="wrapper">
      <header>
        <b-navbar type="is-light">
          <template slot="brand">
            <b-navbar-item @click=profile()>
              <span class="material-icons green">person</span>
            </b-navbar-item>
          </template>
        </b-navbar>
      </header>
      <div>
        <div id="fact" class="fact">
          <br>
          <br>
          <br>
          <br>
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

          <br><br>
          <button-component>
            <span><a @click="singUp">регистрация</a></span>
          </button-component>

          <button-component>
             <span><a @click="singIn">вход</a></span>
          </button-component>

          <modal v-show="showHint" @close="showHint = false">
            <div class="content" v-html="this.text"></div>
          </modal>
        </div>
      </div>
    </div>

    <footer class="footer">
      <div class="container">
        <div class="columns is-mobile">
          <button-component>
            <span class="material-icons blue">home</span>
          </button-component>

          <button-component>
            <span class="material-icons green" @click="mates">group</span>
          </button-component>

          <button-component>
            <span class="material-icons blue" @click="addFact">add_circle</span>
          </button-component>
        </div>
      </div>
    </footer>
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
      this.text = 'Чтобы посмотреть список похожих на вас людей, нужно зарегистрироваться'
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
      this.doHint(action)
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
        this.text = 'Привет. Это Алайкер, приложение для поиска своих, бета-версия.' + '<br>' +
            'Приложение будет показывать тебе факты, которые написали о себе другие люди. Твоя задача ставить оценки. На их основе Алайкер порекомендует тебе максимально подходящих людей.' + '<br><br>' +
            '<b>Что нужно от тебя, чтобы все работало:</b>' + '<br>' +
            '1) Ставить оценки. Чем больше, тем лучше.' + '<br>' +
            '2) Написать факты о себе (кнопка <span class="example material-icons blue">add_circle</span>) Чем больше, тем лучше.' + '<br>' +
            '3) Посмотреть список подходящих тебе людей (эта кнопка <span class="example material-icons green">group</span>)' + '<br>' +
            '4) Написать им.' + '<br>' +
            '5) Можно сюда еще кого-нибудь позвать) Чем больше людей, тем больше вероятность, что среди них найдется именно твой человек' + '<br>'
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
    }
  },
  mounted () {
    this.setHints()
    this.getFirstFacts()
  }
}
</script>


<style>
html, body, #start-page, #empty-layout {
  height: 100%;
}
#start-page {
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

.example {
    position: relative;
    top: 5px;
}
</style>
