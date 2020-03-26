<template>
  <div class="box temp">
      <div class="container">
        <h4 class="subtitle"> {{ fact }}</h4>

        <div class="columns is-mobile">
          <div class="column">
            <span @click="next">
              <svg class="inline-svg-icon main-icon">
                <use xlink:href="../../static/img/icons/sprite.svg#previous"></use>
              </svg>
            </span>
          </div>
          <div class="column">Пожаловаться</div>
          <div class="column">Дубуль</div>
          <div class="column">
             <span @click="next">
              <svg class="inline-svg-icon main-icon">
                <use xlink:href="../../static/img/icons/sprite.svg#thumb-up-outline"></use>
              </svg>
            </span>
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

<style>
  .main-icon {
    max-width: 40px;
  }
</style>
