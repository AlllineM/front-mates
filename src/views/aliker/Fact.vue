<template>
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
        <h4 class="subtitle has-text-centered">{{ fact }}</h4>
      </div>
    </div>

    <modal v-show="showModal" @close="showModal = false">
      <div class="content">
        Наябедничать модератору. Вы уверены?
        <button class="is-success">Да</button>
        <button class="is-danger" >Нет</button>
      </div>
    </modal>

    <modal v-bind:text="this.text" v-show="showHint" @close="showHint = false">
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
    methods: {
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
      },
      closeModalBack: function (ev) {
        this.showModal = false
      }
    },
    mounted () {
      let modalBack = this.$el.querySelector('.modal-background')
      modalBack.addEventListener('click', this.closeModalBack)
      if (this.hints.welcome) {
        this.text = 'Добро пожаловать в Алайкер, приложение для поиска друзей. Чтобы порекомендовать тебе человека, Алайкеру нужно немного узнать про тебя. ' +
          'Можешь пока понажимать на любые кнопки, а он подскажет тебе, что тут происходит'
        this.showHint = true
        this.hints.welcome = false
        localStorage.setItem('hints', JSON.stringify(this.hints))
      }
      this.getRundomFact()
    },
    beforeDestroy: function () {
      let modalBack = this.$el.querySelector('.modal-background')
      modalBack.removeEventListener('click', this.closeModalBack)
    }
  }
</script>

<style>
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
