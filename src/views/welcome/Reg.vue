<template>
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
              <b-input type="password" v-model="password" @blur="$v.password.$touch()" maxlength="30"></b-input>
              <div v-if="$v.password.$error" class="alert alert-danger">
                <template v-if="!$v.password.minLength">
                  Пароль должен состоять хотя бы из {{ $v.password.$params.minLength.min }} символов
                </template>
                <template v-else-if="!$v.password.containsUppercase">
                  Пароль должен содержать хотя бы одну заглавную букву
                </template>
                <template v-else-if="!$v.password.containsLowercase">
                  Пароль должен содержать хотя бы одну строчную букву
                </template>
                <template v-else-if="!$v.password.containsNumber">
                  Пароль должен содержать хотя бы одну цифру
                </template>
                <template v-else>
                  Это поле обзятельно
                </template>
              </div>
            </b-field>

            <b-field label="пароль еще раз *">
              <b-input type="password" v-model="confirmPassword" @blur="$v.confirmPassword.$touch()" maxlength="30"></b-input>
              <div v-if="$v.confirmPassword.$error" class="alert alert-danger">
                <template v-if="!$v.confirmPassword.sameAsPassword">
                  Пароли не совпадают
                </template>
                <template v-else>
                  Это поле обзятельно
                </template>
              </div>
            </b-field>

            <div class="buttons">
              <b-button type="is-primary" native-type="submit" outlined :disabled="$v.$invalid">зарегистрироваться</b-button>
              уже есть аккаунт?
              <b-button type="is-primary" outlined native-type="button" @click="singIn">войти</b-button>
            </div>
        </form>
        <hint v-bind:text="this.text" v-show="showHint" @close="showHint = false"></hint>
      </div>
</template>

<script>
  import {required, minLength, sameAs, email} from 'vuelidate/lib/validators'

  export default {
    data () {
      return {
        email: null,
        password: null,
        confirmPassword: null,
        url: 'http://back.672287-cr25966.tmweb.ru:8081/api/v.0/user/add',
        error: null,
        showHint: false,
        text: null
      }
    },
    validations: {
      email: {
        required,
        email
      },
      password: {
        required,
        minLength: minLength(6),
        containsUppercase: function (value) {
          return /[A-Z]/.test(value)
        },
        containsLowercase: function (value) {
          return /[a-z]/.test(value)
        },
        containsNumber: function (value) {
          return /[0-9]/.test(value)
        }
      },
      confirmPassword: {
        required,
        sameAsPassword: sameAs('password')
      }
    },
    methods: {
      singIn () {
        this.$router.push('login')
      },
      reg () {
        const data = JSON.stringify({
          email: this.email,
          plainPassword: this.password,
          agreeTerms: 1
        })
        this.$store.dispatch('auth/registration', data)
          .then(() => this.$router.push('/fact'))
          .catch((error) => {
            this.text = error
            this.showHint = true
          })
      }
    }
  }
</script>

