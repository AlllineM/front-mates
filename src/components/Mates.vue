<template>
  <div id="fact" class="fact">

    <div class="box" v-for="mate in mates">
      <div class="container">
        <div class="columns is-mobile">
          <div class="column has-text-centered">{{ mate.login }}</div>
          <div class="column">{{ mate.cnt }}</div>
          <div class="column has-text-centered">
            <svg id="account-multiple" class="inline-svg-icon footer-icon">
              <use xlink:href="../../static/img/icons/sprite.svg#account-multiple"></use>
            </svg>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>


<script>
  export default {
    name: 'mates',
    data () {
      return {
        mates: null,
        url: 'https://192.168.0.32:8000/',
        postBody: {
          user_id: 49
        }
      }
    },
    methods: {
      getMates () {
        const str = JSON.stringify(this.postBody)
        this.axios.post(this.url + 'user/get/mates', str)
          .then((response) => {
            this.mates = response.data
          })
          .catch((error) => {
            console.log(error)
          })
      }
    },
    mounted () {
      this.getMates()
    }
  }
</script>
