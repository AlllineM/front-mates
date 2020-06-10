<template>
  <div id="mates" class="mates">

    <div class="box" v-for="mate in mates">
         <div class="columns is-mobile">
          <div class="column has-text-centered">
            <button class="button is-light"
                    @click="isCardModalActive = true
                    showModal(mate.nick, mate.userAliker)">
              {{ mate.nick }}
            </button>
          </div>
          <div class="column has-text-centered">{{ mate.cnt }}</div>
          <div class="column has-text-centered">
            <button class="button is-text" @click="mateCard">карточка</button>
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
    </div>

  </div>
</template>


<script>
  export default {
    name: 'mates',
    data () {
      return {
        mates: null,
        url: 'https://localhost:8000/api/v.0/',
        postBody: {
          user_id: 49
        },
        isCardModalActive: false,
        mateNick: null,
        mateId: null
      }
    },
    methods: {
      getMates () {
        const str = JSON.stringify(this.postBody)
        this.axios.post(this.url + 'user/get/mates', str)
          .then((response) => {
            this.mates = response.data
          })
          .catch((error) => {
            console.log(error)
          })
      },
      showModal (nick, id) {
        this.mateNick = nick
        this.mateId = id
      },
      sendRequest (mateId) {
        const str = JSON.stringify({
          userFrom: 49,
          userTo: this.mateId
        })
        this.axios
          .post(this.url + 'request/add', str)
          .then((response) => {
            // this.$emit('upd', response.balance)
          })
          .catch((error) => {
            this.$emit('upd', 23423)
            console.log(error)
          })
      },
      mateCard () {
        this.$router.push('mate-card')
      }
    },
    mounted () {
      this.getMates()
    }
  }
</script>
