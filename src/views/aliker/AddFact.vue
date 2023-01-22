<template>
  <div id="idfact">
    <div class="box">
      <div class="container">

         <form v-on:submit.prevent="reg" novalidate>

          <div v-if="error" class="alert alert-danger">
            {{error}}
          </div>

           <b-field label="Добавь факт о себе">
		Чтобы рекомендации были точнее, расскажи что-нибудь о себе. По одному факту за раз
             <b-input v-model="body" maxlength="200" type="textarea"></b-input>
           </b-field>

           <div class="buttons">
             <b-button type="is-primary" native-type="submit" outlined>добавить</b-button>
           </div>

          </form>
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
        showModal: false
      }
    },
    methods: {
      reg () {
        const str = JSON.stringify({
          body: this.body
        })
        this.axios
          .post(this.url + 'fact/add', str)
          .then((response) => {
            console.log(response.data)
            this.showModal = true
            this.body = ''
          })
          .catch((error) => {
            this.$emit('upd', 23423)
            console.log(error)
          })
      },
      closeModalBack: function (ev) {
        console.log(ev.offsetX, ev.offsetY)
      }
    },
    mounted () {
      let modalBack = this.$el.querySelector('.modal-background')
      modalBack.addEventListener('click', this.closeModalBack)
    },
    beforeDestroy: function () {
      let modalBack = this.$el.querySelector('.modal-background')
      modalBack.removeEventListener('click', this.closeModalBack)
    }
  }
</script>

