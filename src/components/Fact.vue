<template>
  <div class="temp">

    <div class="tile">
      <div class="tile is-vertical is-8">
        <div class="tile">
          <div class="tile is-parent">
            <article class="tile is-child notification is-info">
              <p>{{ fact }}</p>
            </article>
            <b-button @click="clickMe">Пропустить</b-button>
          </div>
        </div>
      </div>
    </div>

  </div>

</template>



<script>
  export default {
    name: 'temp',
    data () {
      return {
        fact: null
      }
    },
    mounted () {
      this.axios.get('https://192.168.0.32:8000/fact')
      // this.axios.get('https://api.coindesk.com/v1/bpi/currentprice.json')
        .then(response => (this.fact = response.data.body))
    },
    methods: {
      clickMe () {
        this.$buefy.notification.open('Clicked!!')
      }
    }
  }
</script>
