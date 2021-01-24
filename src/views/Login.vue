<template>
  <section>
      <div class="container">
        <form v-on:submit.prevent="reg" novalidate>
          <div v-if="error" class="alert alert-danger">{{error}}</div>
          <b-field label="телефон">
            <b-input type="phone" v-model="phone"></b-input>
          </b-field>

          <div>
            <input type="text"  v-model.lazy="$v.passportData.$model">
            <span v-if="$v.passportData.$error">
              Это поле обязательно
            </span>
          </div>


          <b-field label="пароль">
            <b-input type="password" v-model="password" maxlength="30"></b-input>
          </b-field>
          <b-field>
            <b-input type="hidden" v-model="csrf_token"></b-input>
          </b-field>
          <div class="buttons">
            <b-button type="is-primary" outlined @click="singIn" :disabled="$v.$invalid">войти</b-button>
            <span>нет аккаунта?</span>
            <b-button type="is-primary" outlined @click="reg">зарегистрироваться</b-button>
          </div>
        </form>
      </div>
  </section>
</template>

<script>
  import { required } from 'vuelidate/lib/validators'
  export default {
    data () {
      return {
        phone: null,
        password: null,
        passportData: null,
        error: null
      }
    },
    methods: {
      reg () {
        this.$router.push('reg')
      },
      singIn: function () {
        const data = JSON.stringify({
          phone: this.phone,
          password: this.password,
          csrf_token: 'PjwQJJrSJJjDc2_RhvpqX1SM6hFdtU4UzLnW_DTo-iQ'
        })
        this.$store.dispatch('auth/login', data)
          .then(() => this.$router.push('/fact'))
          .catch(err => console.log(err))
      }
    },
    validations: {
      passportData: {
        required
      }
    }
  }
</script>
