<template>
  <section>
      <div class="container">
        <form v-on:submit.prevent="reg" novalidate>
          <div v-if="error" class="alert alert-danger">{{error}}</div>
          <b-field label="телефон">
            <b-input type="phone" v-model="phone" @blur="$v.phone.$touch()"></b-input>
            <div v-if="$v.phone.$error" class="alert alert-danger">
              Это поле обязательно
            </div>
          </b-field>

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
    <hint v-bind:text="this.text" v-show="showHint" @close="showHint = false"></hint>
  </section>
</template>

<script>
  import { required } from 'vuelidate/lib/validators'
  export default {
    data () {
      return {
        phone: null,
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
          phone: this.phone,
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
      phone: {
        required
      }
    }
  }
</script>
