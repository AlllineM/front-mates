<template>
  <div class="temp">
    <br>
    <br>
    <div class="container">
      <div class="columns is-mobile">
        <div class="column has-text-centered">
          <svg id="arrow-left-bold" class="inline-svg-icon main-icon"  @click="next">
            <use xlink:href="../../static/img/icons/sprite.svg#arrow-left-bold"></use>
          </svg>
        </div>
        <div class="column has-text-centered">
          <svg id="thumb-up-outline" class="inline-svg-icon main-icon" @click="like">
            <use xlink:href="../../static/img/icons/sprite.svg#thumb-up-outline"></use>
          </svg>
        </div>
      </div>
    </div>
    <div class="box">
      <div class="container">
        <h4 class="subtitle has-text-centered">{{ fact }}</h4>
      </div>
    </div>

  </div>
</template>



<script>
  export default {
    name: 'temp',
    data () {
      return {
        fact: null,
        url: 'https://192.168.0.32:8000/',
        postBody: { // пример данных для отправки(позже они преобразуются в json)
          user_id: 51,
          fact_id: null,
          status: null
        }
      }
    },
    methods: {
      getRundomFact () {
        this.axios.get(this.url + 'fact')
          .then((response) => {
            this.fact = response.data.body
            this.postBody.fact_id = response.data.id
          })
      },
      sentReaction () {
        const str = JSON.stringify(this.postBody)
        this.axios.post(this.url + 'reaction/add', str)
          .then((response) => {
            console.log(response)
          })
          .catch((error) => {
            console.log(error)
          })
      },
      like () {
        this.postBody.status = 1
        this.sentReaction()
        this.getRundomFact()
      },
      next () {
        this.postBody.status = 0
        this.sentReaction()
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
    max-width: 30px;
    max-height: 50px;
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
