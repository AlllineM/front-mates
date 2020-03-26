<template>
  <div class="box temp">
      <div class="container">
        <h4 class="subtitle"> {{ fact }}</h4>

        <div class="columns is-mobile">
          <div class="column">
            <svg class="inline-svg-icon main-icon"  @click="next">
              <use xlink:href="../../static/img/icons/sprite.svg#arrow-left-bold"></use>
            </svg>
          </div>
          <div class="column">
            <svg class="inline-svg-icon main-icon" @click="next">
              <use xlink:href="../../static/img/icons/sprite.svg#exclamation-thick"></use>
            </svg>
          </div>
          <div class="column">
            <svg class="inline-svg-icon main-icon" @click="next">
              <use xlink:href="../../static/img/icons/sprite.svg#content-copy"></use>
            </svg>
          </div>
          <div class="column">
            <svg class="inline-svg-icon main-icon" @click="next">
              <use xlink:href="../../static/img/icons/sprite.svg#thumb-up-outline"></use>
            </svg>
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
    max-width: 25px;
  }
  #arrow-left-bold {
    fill: #7957d5;
  }
  #exclamation-thick {
    fill: #ff3860;
  }
  #content-copy {
    fill: #ffdd57;
  }
  #thumb-up-outline {
    fill: #23d160;
  }
</style>
