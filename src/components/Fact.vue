<template>
  <section class="section temp">
    <div class="container">
      <h2 class="subtitle"> {{ fact }}</h2>

      <div class="columns is-mobile">
        <div class="column">
          <b-button @click="next">Пропустить</b-button>
        </div>
        <div class="column"></div>
        <div class="column">
          <b-button @click="like">Лайк</b-button>
        </div>
      </div>
    </div>
  </section>
</template>



<script>
  export default {
    name: 'temp',
    data () {
      return {
        fact: null
      }
    },
    methods: {
      like () {
        this.axios.get('https://192.168.0.32:8000/fact')
        // this.axios.get('https://api.coindesk.com/v1/bpi/currentprice.json')
          .then(response => (this.fact = response.data.body))
      },
      next () {
        this.$buefy.notification.open('Next!!')
      }
    },
    mounted () {
      this.axios.get('https://192.168.0.32:8000/fact')
      // this.axios.get('https://api.coindesk.com/v1/bpi/currentprice.json')
        .then(response => (this.fact = response.data.body))
    }
  }
</script>
