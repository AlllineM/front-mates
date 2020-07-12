<template>
  <section>
    <div class="box">
      <div class="container">
        <h3 class="title">вход</h3>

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

          <b-field>
            <b-input type="hidden" v-model="csrf_token"></b-input>
          </b-field>

          <div class="buttons">
            <b-button type="is-primary" outlined @click="singIn">войти</b-button>

            <span>нет аккаунта?</span>
            <b-button type="is-primary" outlined @click="reg">зарегистрироваться</b-button>
          </div>
        </form>

      </div>
    </div>
  </section>
</template>

<script>
  export default {
    data () {
      return {
        url: 'https://localhost:8000/api/v.0/'
      }
    },
    methods: {
      reg () {
        this.$router.push('reg')
      },
      singIn () {
        const { username, password } = this
        const AUTH_REQUEST = 'VueRocks'
        const str = JSON.stringify({
          phone: this.phone,
          password: this.password,
          csrf_token: 'PjwQJJrSJJjDc2_RhvpqX1SM6hFdtU4UzLnW_DTo-iQ'
        })
        this.axios
          .post(this.url + 'user/login', str)
          .then((response) => {
            console.log(response.data)
          })
        this.$store.dispatch(AUTH_REQUEST, { username, password }).then(() => {
          this.$router.push('/fact')
        })
      }
    }
  }
</script>
