<template>
  <div id="fact" class="fact">
    <div class="box">
      <div class="has-text-centered"><b>входящие заявки</b></div>
    </div>
    <div v-if="!requestsIn.length" class="has-text-centered">У вас сейчас нет входящих заявок</div>
    <div class="box" v-for="request in requestsIn">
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

    <div class="box">
      <div class="has-text-centered"><b>исходящие заявки</b></div>
    </div>
    <div v-if="!requestsOut.length" class="has-text-centered">У вас сейчас нет исходящих заявок</div>
    <div class="box" v-else v-for="request in requestsOut">
      <div class="columns is-mobile">
        <div class="column has-text-centered">
          {{ request.userTo.nick }}
        </div>
      </div>
    </div>
    <div class="box has-text-centered">
      <b-button type="is-text" @click="mates">Перейти к рекомендациям</b-button>
    </div>
  </div>
</template>


<script>
  export default {
    data () {
      return {
        requestsIn: null,
        requestsOut: null,
        url: 'https://localhost:8000/api/v.0/'
      }
    },
    methods: {
      getRequests () {
        this.axios.get(this.url + 'request/get-ins')
          .then((response) => {
            this.requestsIn = response.data.result
          })
          .catch((error) => {
            console.log(error)
          })
        this.axios.get(this.url + 'request/get-outs')
          .then((response) => {
            this.requestsOut = response.data.result
          })
          .catch((error) => {
            console.log(error)
          })
      },
      mates () {
        this.$router.push('/mates')
      }
    },
    mounted () {
      this.getRequests()
    }
  }
</script>
