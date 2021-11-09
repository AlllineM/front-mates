<template>
  <div id="mates" class="mates">
    <div class="box columns is-mobile">
      <div class="column has-text-centered"><b>ник</b></div>
      <div class="column has-text-centered"><b>сходство</b></div>
    </div>
    <div class="box" v-for="mate in mates">
         <div class="columns is-mobile">
	  <div class="column has-text-centered button is-text" @click="mateCard(mate.userAliker)">Пользователь №{{ mate.userAliker }}</div>
          <div class="column has-text-centered button is-text" @click="mateCard(mate.userAliker)">
            {{ mate.cnt }}   
          </div>
          <div v-if="mate.userAliker in cnt" class="column has-text-centered button is-text" @click="showMessages(mate.userAliker)">
            <svg id="circle-multiple" class="inline-svg-icon nav-icon">
              <use xlink:href="../static/img/icons/sprite.svg#circle-multiple"></use>
            </svg>
            {{ cnt[mate.userAliker] }}
          </div>

          <b-modal :active.sync="isCardModalActive" :width="640" scroll="keep">
            <div class="modal-card" style="width: auto">
              <header class="modal-card-head">
                <p class="modal-card-title">заявка</p>
              </header>
              <section class="modal-card-body">
                Отправить заявку пользователю {{ mateNick }} за 900 монет?
              </section>
              <footer class="modal-card-foot">
                <button class="button" type="button" @click="sendRequest(mateId)">отправить заявку</button>
                <button class="button" type="button" @click="$parent.close()">отмена</button>
              </footer>
            </div>
          </b-modal>
        </div>
    </div>
    <hint v-bind:text="this.text" v-show="showHint" @close="showHint = false"></hint>
  </div>
</template>


<script>
  export default {
    name: 'mates',
    data () {
      return {
        mates: null,
        url: localStorage.getItem('url'),
        isCardModalActive: false,
        mateNick: null,
        mateId: null,
        showHint: false,
        hints: JSON.parse(localStorage.getItem('hints')),
        text: null,
        cnt: null
      }
    },
    methods: {
      getMates () {
        this.axios.get(this.url + 'user/get/mates')
          .then((response) => {
            this.mates = response.data.result
          })
          .catch((error) => {
            this.text = error
            this.showHint = true
          })
      },
      showModal (nick, id) {
        this.mateNick = nick
        this.mateId = id
      },
      sendRequest (mateId) {
        const str = JSON.stringify({
          userTo: this.mateId
        })
        this.axios
          .post(this.url + 'request/add', str)
          .then((response) => {
            // this.$emit('upd', response.balance)
          })
          .catch((error) => {
            this.text = error
            this.showHint = true
          })
      },
      mateCard (mateId) {
        this.$router.push({
          path: '/mate-card',
          query: {
            mateId: mateId
          }
        })
      },
      getUnreadCount () {
        this.axios.defaults.headers.common['Authorization'] = localStorage.getItem('token')
        this.axios.get(this.url + 'message/get-unread')
          .then((response) => {
            this.cnt = response.data.result
            console.log(this.cnt)
          })
      },
      showMessages (alikerId) {
        this.$router.push({
          path: '/messages',
          query: {
            alikerId: alikerId
          }
        })
      }
    },
    mounted () {
      if (this.hints.mates) {
        this.text = 'Здесь люди, у которых наибольшее сходство с тобой. ' +
          'Чтобы увидеть факты, которые вам обоим понравились, кликни на ник :)'
        this.showHint = true
        this.hints.mates = false
        localStorage.setItem('hints', JSON.stringify(this.hints))
      }
      this.getMates()
      this.getUnreadCount()
    }
  }
</script>
