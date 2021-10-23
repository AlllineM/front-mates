<template>
    <div class="box">
      <div class="container">

         <form v-on:submit.prevent="reg" novalidate>

          <div v-if="error" class="alert alert-danger">
            {{error}}
          </div>

           <b-field label="Добавь факт о себе">
             <b-input v-model="body" maxlength="200" type="textarea"></b-input>
           </b-field>

           <div class="buttons">
             <b-button type="is-primary" native-type="submit" outlined>добавить</b-button>
           </div>

          </form>


      </div>
    </div>

</template>


<script>
  export default {
    data () {
      return {
        url: 'http://back.672287-cr25966.tmweb.ru/api/v.0/'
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
          })
          .catch((error) => {
            this.$emit('upd', 23423)
            console.log(error)
          })
      }
    }
  }
</script>

