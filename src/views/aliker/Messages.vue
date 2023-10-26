<template>
    <div id="messages">
        <div class="box columns is-mobile is-centered">
            <b>чат с </b>
            <b v-if="mateNick !== null"> {{mateNick}}</b>
            <b v-else> пользователем №{{alikerId}}</b>
            <a class="is-text" @click="showMateCard(alikerId, mateNick)"> &nbsp;посмотреть сходство</a>
        </div>
        <div v-if="this.$store.state.guide.currentStep === 8 && (this.guide && this.guide && this.guide.steps[this.$store.state.guide.currentStep] && this.guide.steps[this.$store.state.guide.currentStep].text)" class="column">
            <div v-bind:style="{ zIndex: guideHeaderHintZindex }" class="notification">
                <div class="content">
                    <span v-html="this.guide.steps[this.$store.state.guide.currentStep].text"></span>
                </div>
            </div>
        </div>
        <div class="box">
            <div class="container">
                <form v-on:submit.prevent="reg" novalidate>
                    <div v-if="error" class="alert alert-danger">
                        {{ error }}
                    </div>
                    <b-field>
                        <b-input v-model="body" maxlength="1000" type="textarea"></b-input>
                    </b-field>
                    <div class="buttons">
                        <b-button type="is-primary" native-type="submit" outlined>отправить</b-button>
                    </div>
                </form>
            </div>
        </div>

        <div class="box" v-for="message in messages">
            <div v-if="alikerId == message.userTo" class="columns is-mobile">
                <div class="column is-one-fifth"></div>
                <div class="column is-four-fifths has-text-centered">{{ message.body }}</div>
            </div>
            <div v-else class="columns is-mobile">
                <div class="column is-four-fifth has-text-centered">{{ message.body }}</div>
                <div class="column is-one-fifths"></div>
            </div>
        </div>
        <modal v-show="showModal" @close="showModal = false">
            <div class="content">
                Сообщение отправлено
            </div>
        </modal>
    </div>
</template>


<script>
  export default {
    data () {
      return {
        url: localStorage.getItem('url'),
        alikerId: this.$route.query.alikerId,
        mateNick: this.$route.query.mateNick,
        messages: null,
        showModal: false,
        guide: JSON.parse(localStorage.getItem('guide'))
      }
    },
    methods: {
      reg () {
        const str = JSON.stringify({
          body: this.body,
          userTo: this.$route.query.alikerId
        })
        this.axios
          .post(this.url + 'message/send', str)
          .then((response) => {
            this.body = ''
            this.getMessages()
          })
          .catch((error) => {
            this.$emit('upd', 23423)
            console.log(error)
          })
      },
      getMessages () {
        const str = JSON.stringify({
          userId: this.$route.query.alikerId
        })
        this.axios.post(this.url + 'message/get', str)
          .then((response) => {
            this.messages = response.data.result
          })
          .catch((error) => {
            console.log(error)
          })
      },
      showMateCard (mateId, mateNick) {
        this.$router.push({
          path: '/mate-card',
          query: {
            mateId: mateId,
            mateNick: mateNick
          }
        })
      }
    },
    mounted () {
      this.getMessages()
    }
  }
</script>

