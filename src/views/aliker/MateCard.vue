<template>
  <div id="mate-card">
    <div class="box">
      <div class="columns is-mobile">
        <div class="column has-text-centered">Здесь факты, которые понравились вам обоим</div>
      </div>
      <div class="columns is-mobile">
        <div class="column has-text-centered buttons">
           <b-button type="is-primary" @click="sendMessage(alikerId)" is-text>написать пользователю {{ alikerId }}</b-button>
        </div>
      </div>
    </div>

    <div class="box" v-for="fact in facts">
      <div class="columns is-mobile">
        <div class="column has-text-centered">{{ fact.body }}</div>
      </div>
    </div>


    <div class="box" v-for="fact in facts">
      <div class="columns is-mobile">
        <div class="column has-text-centered">{{ fact.body }}</div>
      </div>
    </div>

    <div class="box">
      <div class="columns is-mobile">
        <div class="column has-text-centered buttons">
           <b-button type="is-primary" @click="sendMessage(alikerId)" outlined>написать</b-button>
        </div>
      </div>
    </div>
  </div>
</template>


<script>
  export default {
    data () {
      return {
        alikerId: this.$route.query.mateId,
        facts: null,
        url: localStorage.getItem('url'),
        postBody: {
          alikerId: this.$route.query.mateId
        }
      }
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
      },
      sendMessage (alikerId) {
        this.$router.push({
          path: '/messages',
          query: {
            alikerId: alikerId
          }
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
