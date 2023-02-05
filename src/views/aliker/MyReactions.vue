<template>
  <div id="my-reactions">
    <div class="box">
      <div class="title">Мои оценки:</div>
      <div class="container my-reactions">
        <div class="box" v-for="fact in facts">
          <div class="columns is-mobile">
            <div class="column is-four-fifths">{{ fact.body }}</div>
            <div class="column is-one-fifth">
              <span v-if="fact.status == 0" class="material-icons blue">skip_next</span>
              <span v-else-if="fact.status == 1" class="material-icons green">thumb_up</span>
              <span v-else-if="fact.status == 2" class="material-icons gold">star</span>
              <span v-else-if="fact.status == 3" class="material-icons red">thumb_down</span>
            </div>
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
      this.axios.get(this.url + 'reaction/get/all')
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

<style>
.my-reactions {
  max-height: 500px;
  overflow-y: auto;
}
</style>
