<template>
  <div class="box temp">
      <div class="container">
        <h4 class="subtitle"> {{ fact }}</h4>

        <div class="columns is-mobile">
          <div class="column">
            <b-button type="is-primary" @click="next">skip</b-button>
          </div>
          <div class="column"></div>
          <div class="column"></div>
          <div class="column">
            <b-button type="is-success" @click="like">like</b-button>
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
    methods: {
      getRundomFact () {
        this.axios.get('https://192.168.0.32:8000/fact')
          .then(response => (this.fact = response.data.body))
      },
      like () {
        this.getRundomFact()
      },
      next () {
        this.getRundomFact()
      }
    },
    mounted () {
      this.getRundomFact()
    }
  }
</script>
