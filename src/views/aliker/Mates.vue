<template>
  <div id="mates" class="mates">
    <div class="box columns is-mobile">
      <div class="column has-text-centered"><b>ник</b></div>
      <div class="column has-text-centered"><b>рейтинг</b></div>
    </div>
    <div class="box" v-for="mate in mates">
         <div class="columns is-mobile">
          <div class="column has-text-centered">
            <button class="button is-light"
                    @click="isCardModalActive = true
                    showModal(mate.nick, mate.userAliker)">
              <span>user №</span>
              <span v-if="!mate.nick">{{ mate.userAliker }}</span>
              <span v-else>{{ mate.nick }}</span>
            </button>
          </div>
          <div class="column has-text-centered button is-text" @click="mateCard">{{ mate.cnt }}</div>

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
        url: 'http://back.672287-cr25966.tmweb.ru/api/v.0/',
        isCardModalActive: false,
        mateNick: null,
        mateId: null,
        showHint: false,
        hints: JSON.parse(localStorage.getItem('hints')),
        text: null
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
      mateCard () {
        this.$router.push('mate-card')
      }
    },
    mounted () {
      if (this.hints.mates) {
        this.text = 'Здесь список пользователей, у которых наибольший рейтинг сходства с тобой. ' +
          'Чтобы увидеть факты, которые вы оценили одинаково, кликни на ник и отправь заявку :)'
        this.showHint = true
        this.hints.mates = false
        localStorage.setItem('hints', JSON.stringify(this.hints))
      }
      this.getMates()
    }
  }
</script>
