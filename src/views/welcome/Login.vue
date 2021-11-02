<template>
  <section>
      <div class="container">
        <form v-on:submit.prevent="reg" novalidate>
          <div v-if="error" class="alert alert-danger">{{error}}</div>
          <b-field label="email *">
              <b-input type="email" v-model="email" @blur="$v.email.$touch()"></b-input>
              <div v-if="$v.email.$error" class="alert alert-danger">
                <template v-if="!$v.email.email">
                  Введите валидный email
                </template>
                <template v-else>
                  Это поле обзятельно
                </template>
              </div>
          </b-field>

          <b-field label="пароль *">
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
    <hint v-bind:text="this.text" v-show="showHint" @close="showHint = false"></hint>
  </section>
</template>

<script>
  import { required } from 'vuelidate/lib/validators'
  export default {
    data () {
      return {
        email: null,
        password: null,
        error: null,
        showHint: false,
        text: null
      }
    },
    methods: {
      reg () {
        this.$router.push('reg')
      },
      singIn: function () {
        const data = JSON.stringify({
          email: this.email,
          password: this.password,
          csrf_token: 'PjwQJJrSJJjDc2_RhvpqX1SM6hFdtU4UzLnW_DTo-iQ'
        })
        this.$store.dispatch('auth/login', data)
          .then(() => this.$router.push('/fact'))
          .catch((error) => {
            this.text = error
            this.showHint = true
          })
      }
    },
    validations: {
      email: {
        required
      },
      password: {
        required
      }
    }
  }
</script>
