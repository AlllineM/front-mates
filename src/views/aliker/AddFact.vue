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
        body: '',
        showModal: false,
        error: null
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
            this.body = ''
            this.showModal = true
          })
          .catch((error) => {
            console.log(error)
          })
      }
    }
  }
</script>

