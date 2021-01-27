<template>
  <div id="fact" class="fact">
    <br>
    <br>
    <br>
    <div class="container">
      <div class="columns is-mobile">
        <div class="column has-text-centered">
          <b-button type="is-text">
            <svg id="arrow-left-bold" class="inline-svg-icon main-icon"  @click="rate('next')">
              <use xlink:href="../../static/img/icons/sprite.svg#arrow-left-bold"></use>
            </svg>
          </b-button>
        </div>
        <div class="column has-text-centered">
          <b-button type="is-text">
            <svg id="arrow-left-bold" class="inline-svg-icon main-icon"  @click="rate('same')">
              <use xlink:href="../../static/img/icons/sprite.svg#arrow-left-bold"></use>
            </svg>
          </b-button>
        </div>
        <div class="column has-text-centered">
          <b-button type="is-text">
            <svg id="thumb-up-outline" class="inline-svg-icon main-icon" @click="rate('like')">
              <use xlink:href="../../static/img/icons/sprite.svg#thumb-up-outline"></use>
            </svg>
          </b-button>
        </div>
      </div>
    </div>
    <div class="box">
      <div class="container">
        <h4 class="subtitle has-text-centered">{{ fact }}</h4>
      </div>
    </div>
    <div class="container">
      <div class="columns is-mobile">
        <div class="column has-text-centered">
          <b-button type="is-text">
            <svg id="exclamation-thick" class="inline-svg-icon footer-icon" @click="showModal = true">
              <use xlink:href="../../static/img/icons/sprite.svg#exclamation-thick"></use>
            </svg>
          </b-button>
        </div>
        <div class="column has-text-centered">
          <b-button type="is-text">
            <svg id="content-copy" class="inline-svg-icon footer-icon" @click="showModal = true">
              <use xlink:href="../../static/img/icons/sprite.svg#content-copy"></use>
            </svg>
          </b-button>
        </div>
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
            status: 1,
            hintText: 'Лайк. Тебе понравился факт, ты бы хотел общаться с человеком, который это написал'
          },
          next: {
            status: 0,
            hintText: 'Пропустить, не ставить оценку'
          },
          same: {
            status: 2,
            hintText: 'Ты можешь сказать про себя тоже самое. Старайся использовать эту кнопку. Рекомендации будут точнее'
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
        } else {
          this.postBody.status = this.rateData[action].status
          this.sentReaction()
          this.getRundomFact()
        }
      },
      getRundomFact () {
        this.axios.defaults.headers.common['Authorization'] = localStorage.getItem('token')
        this.axios.get(this.url + 'fact/get-random')
          .then((response) => {
            this.fact = response.data.result.body
            this.postBody.fact_id = response.data.result.id
          })
      },
      sentReaction () {
        const str = JSON.stringify(this.postBody)
        this.axios.post(this.url + 'reaction/add', str)
      }
    },
    mounted () {
      if (this.hints.welcome) {
        this.text = 'Добро пожаловать в Алайкер, приложение для поиска своих :) Чтобы порекомендовать тебе человека, нам нужно немного узнать про тебя. ' +
          'Мы будем показывать тебе разные факты о людях, а твоя задача оценивать эти факты.' +
          'Можешь пока понажимать на любые кнопки, а мы подскажем тебе, что тут происходит'
        this.showHint = true
        this.hints.welcome = false
        localStorage.setItem('hints', JSON.stringify(this.hints))
      }
      this.getRundomFact()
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
</style>
