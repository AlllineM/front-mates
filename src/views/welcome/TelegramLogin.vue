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
    mounted () {
      this.$store.dispatch('auth/telegramLogin')
        .then(() => this.$router.push('/fact'))
        .catch((error) => {
          this.text = error
          this.showModal = true
          this.$router.push('fact')
        })
    }
  }
</script>
