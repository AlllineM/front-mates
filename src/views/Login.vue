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
    methods: {
      reg () {
        this.$router.push('reg')
      },
      singIn: function () {
        let phone = this.phone
        let password = this.password
        this.$store.dispatch('login', { phone, password })
          .then(() => this.$router.push('/'))
          .catch(err => console.log(err))
      },
      singInOld () {
        const data = JSON.stringify({
          phone: this.phone,
          password: this.password,
          csrf_token: 'PjwQJJrSJJjDc2_RhvpqX1SM6hFdtU4UzLnW_DTo-iQ'
        })
        this.$store.dispatch('auth/login', data)
          .then(() => this.$router.push('/'))
          .catch(err => console.log(err))
      }
    }
  }
</script>
