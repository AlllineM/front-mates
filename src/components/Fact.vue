<template>
  <div id="fact" class="fact">
    <br>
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
    <div class="container">
      <div class="columns is-mobile">
        <div class="column has-text-centered">
          <svg id="exclamation-thick" class="inline-svg-icon footer-icon">
            <use xlink:href="../../static/img/icons/sprite.svg#exclamation-thick"></use>
          </svg>
        </div>
        <div class="column has-text-centered">
          <svg id="content-copy" class="inline-svg-icon footer-icon">
            <use xlink:href="../../static/img/icons/sprite.svg#content-copy"></use>
          </svg>
        </div>
      </div>
    </div>


  </div>
</template>



<script>
  export default {
    name: 'fact',
    data () {
      return {
        fact: null,
        url: localStorage.getItem('url'),
        postBody: {
          user_id: 51,
          fact_id: null,
          status: null
        }
      }
    },
    methods: {
      getRundomFact () {
        let token = localStorage.getItem('token')
        console.log(localStorage.getItem('token'))
        let config = {
          headers: {
            'authorization': token
          }
        }
        this.axios.get(this.url + 'fact/get-random', config)
          .then((response) => {
            console.log(response)
            this.fact = response.data.result.body
            this.postBody.fact_id = response.data.result.id
          })
          .catch(function (error) {
            if (error.response) {
              // The request was made and the server responded with a status code
              // that falls out of the range of 2xx
              console.log(error.response.data)
              console.log(error.response.status)
              console.log(error.response.headers)
            } else if (error.request) {
              // The request was made but no response was received
              // `error.request` is an instance of XMLHttpRequest in the browser and an instance of
              // http.ClientRequest in node.js
              console.log(error.request)
            } else {
              // Something happened in setting up the request that triggered an Error
              console.log('Error', error.message)
            }
            console.log(error.config)
          })
      },
      sentReaction () {
        const str = JSON.stringify(this.postBody)
        this.axios.post(this.url + 'reaction/add', str)
          .then((response) => {
            // this.$emit('upd', response.balance)
          })
          .catch((error) => {
            this.$emit('upd', 23423)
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
  #thumb-up-outline {
    fill: #23d160;
  }
  #exclamation-thick {
    fill: #ff3860;
  }
  #content-copy {
    fill: #ffdd57;
  }
</style>
