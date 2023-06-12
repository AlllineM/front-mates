<template>
    <div class="container">
        <form v-on:submit.prevent="reg" novalidate>
            <div v-if="error" class="alert alert-danger">{{ error }}</div>

            <b-field label="Ник">
                <b-input type="login" v-model="login" @blur="$v.login.$touch()"></b-input>
            </b-field>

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
                    <template>
                        Это поле обзятельно
                    </template>
                </div>
            </b-field>

            <div class="columns">
                <div class="column">
                    <b-button type="is-primary" outlined native-type="submit" :disabled="$v.$invalid">
                        зарегистрироваться
                    </b-button>
                </div>
            </div>
            <br>
            <div class="columns">
                <div class="column">
                    уже есть аккаунт?
                </div>
            </div>
            <div class="columns">
                <div class="column">
                    <b-button type="is-primary" outlined native-type="button" @click="singIn">войти</b-button>
                </div>
            </div>
        </form>
        <modal v-show="showHint" @close="showHint = false">
            <div class="content" v-html="this.text"></div>
        </modal>
    </div>
</template>

<script>
  import {required, email} from 'vuelidate/lib/validators'

  export default {
    data () {
      return {
        email: null,
        password: null,
        login: null,
        url: 'http://localhost:7777/api/v.0/user/add',
        error: null,
        showModal: false,
        text: null,
        showHint: false,
        hints: JSON.parse(localStorage.getItem('hints'))
      }
    },
    validations: {
      email: {
        required,
        email
      },
      password: {
        required
      }
    },
    methods: {
      singIn () {
        this.$router.push('login')
      },
      reg () {
        const data = JSON.stringify({
          email: this.email,
          nick: this.login,
          plainPassword: this.password,
          agreeTerms: 1,
          firstFacts: JSON.parse(localStorage.getItem('firstFacts'))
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
      if (this.hints.reg) {
        this.text = 'Если вам кто-то напишет, уведомление придет на почту. ' +
            'Указывайте реальную почту при регистрации и проверяйте папку спам. ' +
            'А еще лучше сразу переходите общаться в телегу или куда-нибудь еще) Нормальные уведомления будут, но позже.'
        this.showHint = true
        this.hints.reg = false
        localStorage.setItem('hints', JSON.stringify(this.hints))
      }
    }
  }
</script>

