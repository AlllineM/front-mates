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
              <b-input
                  type="password"
                  v-model="password"
                  @blur="$v.password.$touch()"
                  maxlength="20"
                  v-bind:placeholder=placeholder
              ></b-input>
              <div v-if="$v.password.$error" class="alert alert-danger">
                <template v-if="!$v.password.minLength">
                  Пароль должен состоять хотя бы из {{ $v.password.$params.minLength.min }} символов
                </template>
                <template v-else>
                  Это поле обзятельно
                </template>
              </div>
            </b-field>

            <b-field label="пароль еще раз *">
              <b-input type="password" v-model="confirmPassword" @blur="$v.confirmPassword.$touch()" maxlength="20"></b-input>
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
              <b-button type="is-text" native-type="button" @click="singIn">войти</b-button>
            </div>
        </form>
        <modal v-bind:text="this.text" v-show="showModal" @close="showModal = false"></modal>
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
        url: 'http://localhost:7777/api/v.0/user/add',
        error: null,
        showModal: false,
        text: null,
        placeholder: 'минимум 6 символов'
      }
    },
    validations: {
      email: {
        required,
        email
      },
      password: {
        required,
        minLength: minLength(6)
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
            this.showModal = true
          })
      }
    },
    mounted () {
      let hints = {
        welcome: true,
        like: true,
        same: true,
        dislike: true,
        skip: true,
        mates: true
      }
      localStorage.setItem('hints', JSON.stringify(hints))
    }
  }
</script>

