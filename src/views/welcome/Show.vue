<template>
  <div id="show">
    <div class="box">
      <div class="title">Новые факты</div>
      <div class="container my-reactions">
        <div class="box" v-for="fact in facts">
          <div class="columns is-mobile">
            <div class="column is-four-fifths">{{ fact.body }}</div>
            <div class="column is-one-fifth">{{ fact.status }}</div>
          </div>
          <div class="columns is-mobile">
            <div class="column is-one-quarter">Бан</div>
            <div class="column is-one-quarter">Тень</div>
            <div class="column is-one-quarter">Спорно</div>
            <div class="column is-one-quarter">Одобрить</div>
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
      this.axios.get('http://aliker.ru:7777/api/v.1/crm/fact/get/new')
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
// <div className="column is-one-fifth">
//   <span v-if="fact.status == 'skip'" className="material-icons blue">skip_next</span>
//   <span v-else-if="fact.status == 'like'" className="material-icons green">thumb_up</span>
//   <span v-else-if="fact.status == 'same'" className="material-icons gold">star</span>
//   <span v-else-if="fact.status == 'dislike'" className="material-icons red">thumb_down</span>
// </div>
</script>

<style>
.my-reactions {
  max-height: 500px;
  overflow-y: auto;
}
</style>
