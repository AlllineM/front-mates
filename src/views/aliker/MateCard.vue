<template>
  <div id="mate-card">
    <div class="box" v-for="fact in facts">
      <div class="columns is-mobile">
        <div class="column has-text-centered">{{ fact.body }}</div>
      </div>
    </div>
  </div>
</template>


<script>
  export default {
    data () {
      return {
        facts: null,
        url: localStorage.getItem('url'),
        postBody: {
          alikerId: this.$route.query.mateId
        }
      }
    },
    methods: {
      getFacts () {
        console.log(this.$route.query.mateId)
        console.log(this.postBody.alikerId)
        const str = JSON.stringify(this.postBody)
        this.axios.post(this.url + 'reaction/get/common', str)
          .then((response) => {
            this.facts = response.data.result
          })
          .catch((error) => {
            console.log(error)
          })
      }
    },
    mounted () {
      this.getFacts()
    }
  }
</script>

<style>
  #mate-card {
    overflow-y: scroll
  }
</style>
