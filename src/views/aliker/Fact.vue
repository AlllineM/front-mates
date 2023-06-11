<template>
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
    <br>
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
      }
    },
    mounted () {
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
      this.getRundomFact()
    }
  }
</script>
