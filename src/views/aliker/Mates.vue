<template>
    <div id="mates">
        <div class="box columns is-mobile">
            <div class="column has-text-centered is-three-quarters">
                <div class="title">Мэтчи</div>
            </div>
            <div class="column has-text-right is-one-quarter">
                <b-button type="is-text" @click="doHint">
                    <span class="material-icons grey">help</span>
                </b-button>
            </div>
        </div>
        <div v-if="this.$store.state.guide.currentStep === 6 && (this.guide && this.guide.steps[this.$store.state.guide.currentStep] && this.guide.steps[this.$store.state.guide.currentStep].text)" class="column">
            <div v-bind:style="{ zIndex: guideHeaderHintZindex }" class="notification">
                <div class="content">
                    <span v-html="this.guide.steps[this.$store.state.guide.currentStep].text"></span>
                </div>
            </div>
        </div>
        <div class="box columns is-mobile">
            <div class="column has-text-centered is-one-third"><b>ник</b></div>
            <div class="column has-text-right is-two-thirds">
                <b>рейтинг сходства</b>
            </div>
        </div>
        <div v-if="!mates.length" class="box columns is-mobile">
            <div class="column has-text-centered">
                У тебя пока нет мэтчей. Чтобы они появились, ставь оценки(минимум 50) и напиши несколько фактов о себе
            </div>
        </div>
        <div id="list-mates">
            <div class="box" v-for="mate in mates">
                <div class="columns is-mobile">
                    <div class="column is-half has-text-left button is-text" @click="mateCard(mate.user_aliker_id, mate.nick)">
                        <span v-if="mate.nick">
                          {{ mate.nick }}
                        </span>
                        <span v-else>Пользователь №{{ mate.user_aliker_id }}</span>
                    </div>
                    <div class="column is-one-quarter has-text-centered button is-text" @click="mateCard(mate.user_aliker_id, mate.nick)">
                        {{ mate.rating }}
                    </div>
                    <div class="column is-one-quarter has-text-centered button is-text" @click="showMessages(mate.user_aliker_id, mate.nick)">
                        <span class="material-icons orange">chat</span>
                        <span v-if="mate.user_aliker_id in cnt"> {{ cnt[mate.user_aliker_id] }}</span>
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
                                <button class="button" type="button" @click="sendRequest(mateId)">отправить заявку
                                </button>
                                <button class="button" type="button" @click="$parent.close()">отмена</button>
                            </footer>
                        </div>
                    </b-modal>
                </div>
            </div>
        </div>
        <modal v-bind:text="this.text" v-show="showHint" @close="showHint = false">
            <div class="content">{{ this.text }}</div>
        </modal>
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
        cnt: null,
        guide: JSON.parse(localStorage.getItem('guide'))
      }
    },
    methods: {
      getMates () {
        this.axios.get(this.url + 'user/get/new-mates')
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
      mateCard (mateId, mateNick) {
        let currentStep = this.$store.state.guide.currentStep
        if (currentStep === 6) {
          this.$store.dispatch('guide/nextStep')
        }
        this.$router.push({
          path: '/mate-card',
          query: {
            mateId: mateId,
            mateNick: mateNick
          }
        })
      },
      getUnreadCount () {
        this.axios.defaults.headers.common['Authorization'] = localStorage.getItem('token')
        this.axios.get(this.url + 'message/get-unread')
          .then((response) => {
            this.cnt = response.data.result
          })
      },
      showMessages (alikerId, mateNick) {
        this.$router.push({
          path: '/messages',
          query: {
            alikerId: alikerId,
            mateNick: mateNick
          }
        })
      },
      doHint () {
        this.text = 'Здесь люди, у которых наибольшее сходство с тобой. ' +
          'Чтобы увидеть, в чем вы совпали, кликни на ник. Для более точных рекомендаций ставь оценки, чем больше, тем лучше'
        this.showHint = true
      }
    },
    mounted () {
      this.getMates()
      this.getUnreadCount()
    }
  }
</script>
<style>
#mates {
    overflow-y: scroll
}
#list-mates {
    max-height: 500px;
    overflow-y: auto;
}
</style>
