<template>
  <div id="fact" class="fact">

    <div class="has-text-centered"><b>входящие заявки</b></div>
    <div class="box" v-for="request in requests.in">
      <div class="columns is-mobile">
        <div class="column has-text-centered">
          {{ request.userFrom.nick }}
        </div>
        <div class="column has-text-centered">
          <b-button type="is-text">принять</b-button>
        </div>
        <div class="column has-text-centered">
          <b-button type="is-text">отклонить</b-button>
        </div>
      </div>
    </div>


    <div class="has-text-centered"><b>исходящие заявки</b></div>
    <div class="box" v-for="request in requests.out">
      <div class="columns is-mobile">
        <div class="column has-text-centered">
          {{ request.userTo.nick }}
        </div>
      </div>
    </div>
  </div>


</template>


<script>
  export default {
    data () {
      return {
        requests: null,
        url: 'https://localhost:8000/api/v.0/'
      }
    },
    methods: {
      getRequests () {
        this.axios.get(this.url + 'request/get-all')
          .then((response) => {
            this.requests = response.data
            console.log(response.data[0])
          })
          .catch((error) => {
            console.log(error)
          })
      }
    },
    mounted () {
      this.getRequests()
    }
  }
</script>
