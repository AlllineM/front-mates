<template>
  <div id="my-facts">
    <div class="box">
      <div class="container">
        <h2> Мои факты: </h2>
        <div class="box" v-for="fact in facts">
          <div class="columns is-mobile">
            <div class="column">{{ fact.body }}</div>
          </div>
        </div>
      </div>
    </div>
    <modal v-show="showModal" @close="showModal = false">
      <div class="content">
        Факт добавлен
      </div>
    </modal>
  </div>
</template>


<script>
export default {
  data () {
    return {
      url: localStorage.getItem('url'),
      facts: null,
      error: null,
      showModal: false
    }
  },
  methods: {
    getAllMine () {
      this.axios.get(this.url + 'fact/get-all')
        .then((response) => {
          this.facts = response.data.result
          console.log(this.facts)
        })
        .catch((error) => {
          this.error = error
        })
    }
  },
  mounted () {
    this.getAllMine()
  }
}
</script>

