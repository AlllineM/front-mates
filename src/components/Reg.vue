<template>
    <div class="box">
      <div class="container">
        <h3 class="title">регистрация</h3>

         <form v-on:submit.prevent="reg" novalidate>

          <div v-if="error" class="alert alert-danger">
            {{error}}
          </div>

          <b-field label="телефон">
            <b-input type="phone" v-model="phone"></b-input>
          </b-field>

           <b-field label="пароль">
             <b-input type="password" v-model="password" maxlength="30"></b-input>
           </b-field>

           <b-field label="пароль еще раз">
             <b-input type="password" maxlength="30"></b-input>
           </b-field>

           <div class="buttons">
             <b-button type="is-primary" native-type="submit" outlined>зарегистрироваться</b-button>

             уже есть аккаунт?

             <b-button type="is-primary" outlined native-type="button" @click="singIn">войти</b-button>
           </div>

          </form>


      </div>
    </div>

</template>


<script>
  export default {
    data () {
      return {
        url: 'https://localhost:8000/'
      }
    },
    methods: {
      singIn () {
        this.$router.push('login')
      },
      reg () {
        console.log(this.phone)
        const str = JSON.stringify({
          phone: this.phone,
          plainPassword: this.password,
          agreeTerms: 1
        })
        console.log(str)
        this.axios
          .post(this.url + 'register', str)
          .then((response) => {
            console.log(response.data)
            // this.$emit('upd', response.balance)
          })
          .catch((error) => {
            this.$emit('upd', 23423)
            console.log(error)
          })
      }
    }
  }
</script>

