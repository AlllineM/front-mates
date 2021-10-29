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
    props: {
      userId: {
        type: String,
        default: null,
      },
    },
    data () {
      return {
        facts: null,
        url: localStorage.getItem('url'),
        postBody: {
          alikerId: 614
        }
      }
    },
    created () {
      console.log('Params: ', this.$route.params)
    },
    methods: {
      getFacts () {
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
