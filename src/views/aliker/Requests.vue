<template>
  <div id="fact" class="fact">



    <div class="has-text-centered"><b>исходящие заявки</b></div>
    <div v-if="!requests" class="alert alert-danger">Тут какая-то фигня</div>
    <div v-if="!requests.length" class="alert alert-danger">А тут пустой</div>
    <div class="box" v-else v-for="request in requests">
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
        this.axios.get(this.url + 'request/get-in')
          .then((response) => {
            this.requests = response.data.result
            console.log(response.data)
            console.log(this.requests)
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
