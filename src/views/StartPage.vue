<template>
  <div id="start-page">
    <div id="wrapper">
      <header>
        <b-navbar type="is-light">
          <template slot="brand">
            <b-navbar-item tag="router-link" :to="{ path: '/profile' }">
              <span class="material-icons green">person</span>
            </b-navbar-item>
            <b-navbar-item tag="router-link" :to="{ path: '/mates' }">
              <messagecount></messagecount>
            </b-navbar-item>
          </template>
        </b-navbar>
      </header>
      <div>



        <div id="fact" class="fact">
          <br>
          <br>
          <br>
          <div class="container">
            <div class="columns is-mobile">
              <div class="column has-text-centered">
                <b-button type="is-text">
                  <svg id="arrow-left-bold" class="inline-svg-icon main-icon"  @click="rate('skip')">
                    <use xlink:href="../../static/img/icons/sprite.svg#arrow-left-bold"></use>
                  </svg>
                </b-button>
              </div>
              <div class="column has-text-centered">
                <b-button type="is-text">
                  <span class="material-icons red" @click="rate('dislike')">thumb_down</span>
                </b-button>
              </div>
              <div class="column has-text-centered">
                <b-button type="is-text">
                  <span class="material-icons gold" @click="rate('same')">star</span>
                </b-button>
              </div>
              <div class="column has-text-centered">
                <b-button type="is-text">
                  <span class="material-icons green" @click="rate('like')">thumb_up</span>
                </b-button>
              </div>
            </div>
          </div>
          <div class="box">
            <div class="container">
              <h4 class="subtitle has-text-centered">Тут будут факты{{ fact }}</h4>
            </div>
          </div>

          <modal v-show="showModal" @close="showModal = false">
            <div class="content">
              Наябедничать модератору. Вы уверены?
              <button class="is-success">Да</button>
              <button class="is-danger" >Нет</button>
            </div>
          </modal>

          <hint v-bind:text="this.text" v-show="showHint" @close="showHint = false"></hint>
        </div>
      </div>
    </div>

    <footer class="footer">
      <div class="container">
        <div class="columns is-mobile">
          <div class="column has-text-centered">
            <b-button type="is-text">
              <svg id="plus-circle" class="inline-svg-icon footer-icon" @click="fact">
                <use xlink:href="../../static/img/icons/sprite.svg#home"></use>
              </svg>
            </b-button>
          </div>
          <div class="column has-text-centered">
            <b-button type="is-text">
              <svg id="account-multiple" class="inline-svg-icon footer-icon"  @click="mates">
                <use xlink:href="../../static/img/icons/sprite.svg#account-multiple"></use>
              </svg>
            </b-button>
          </div>
          <div class="column has-text-centered">
            <b-button type="is-text">
              <svg id="plus-circle" class="inline-svg-icon footer-icon" @click="addFact">
                <use xlink:href="../../static/img/icons/sprite.svg#plus-circle"></use>
              </svg>
            </b-button>
          </div>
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
      postBody: {
        fact_id: null,
        status: null
      },
      rateData: {
        like: {
          status: 'LIKE',
          hintText: 'Лайк. Ставь эту оценку, если ты хотел бы общаться с человеком, который это написал'
        },
        skip: {
          status: 'SKIP',
          hintText: 'Пропустить, не ставить оценку'
        },
        same: {
          status: 'SAME',
          hintText: 'Ставь эту оценку, если ты можешь сказать про себя тоже самое. Старайся использовать эту кнопку, рекомендации будут точнее'
        },
        dislike: {
          status: 'DISLIKE',
          hintText: 'Не нравится. Ты не хотел бы общаться с человеком, который это написал или лайкнул'
        }
      },
      showModal: false,
      showHint: false,
      text: '',
      hints: JSON.parse(localStorage.getItem('hints'))
    }
  },
  computed: {
    balance () {
      return this.$store.state.auth.balance
    }
  },
  methods: {
    mates () {
      this.$router.push('mates')
    },
    fact () {
      this.$router.push('fact')
    },
    addFact () {
      this.$router.push('add-fact')
    },
    update (id) {
      console.log('qq')
    },
    rate (action) {
      if (this.hints[action]) {
        this.text = this.rateData[action].hintText
        this.showHint = true
        this.hints[action] = false
        localStorage.setItem('hints', JSON.stringify(this.hints))
      }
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
    }
  },
  created () {
    this.$store.dispatch('auth/getBalance')
  },
  mounted () {
    if (this.hints.welcome) {
      this.text = 'Добро пожаловать в Алайкер, приложение для поиска друзей. Чтобы порекомендовать тебе человека, Алайкеру нужно немного узнать про тебя. ' +
          'Можешь пока понажимать на любые кнопки, а он подскажет тебе, что тут происходит'
      this.showHint = true
      this.hints.welcome = false
      localStorage.setItem('hints', JSON.stringify(this.hints))
    }
    this.getRundomFact()
  }
}
</script>


<style>
.nav-icon {
  max-width: 20px;
  max-height: 20px;
  margin-right: 5px;
}
.footer-icon {
  max-width: 25px;
  max-height: 25px;
}
#star, #circle-multiple {
  fill: #ffd800
}
#account-multiple {
  fill: #23d160
}
#plus-circle, #home {
  fill: #7957d5
}



html, body, #start-page {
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
.material-icons.orange {
  color: #ff8200;
}
.material-icons.green {
  color: #23d160;
}
.navbar-burger {
  display: none;
}
.main-icon {
  max-width: 30px;
  max-height: 50px;
}
#arrow-left-bold {
  fill: #7957d5;
}
#thumb-up-outline {
  fill: #23d160;
}
#exclamation-thick {
  fill: #ff3860;
}
#content-copy {
  fill: #ffdd57;
}
.material-icons.orange {
  color: #ff8200;
}
.material-icons.green {
  color: #23d160;
}
.material-icons.red {
  color: #ff4040;
}
.material-icons.gold {
  color: #ffd700;
}
</style>

