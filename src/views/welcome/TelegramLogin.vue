<template>
    <div>
        <modal v-bind:text="this.text" v-show="showModal" @close="showModal = false"></modal>
    </div>
</template>

<script>
  export default {
    data () {
      return {
        text: null,
        showModal: false,
        token: null
      }
    },
    methods: {
      sendLog (action) {
        let logData = {
          temporaryUserId: localStorage.getItem('temporaryUserId'),
          action: action
        }
        this.axios.post(localStorage.getItem('url') + 'log/create', JSON.stringify(logData))
      }
    },
    mounted () {
      this.$store.dispatch('auth/telegramLogin')
        .then(() => this.$router.push('/fact'))
        .catch((error) => {
          this.text = error
          this.showModal = true
          this.$router.push('fact')
        })
      this.sendLog('telegramLogin/login')
    }
  }
</script>
