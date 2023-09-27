<template>
    <div class="container">
        <div class="has-text-centered">
            <span>(Уведомления о личных сообщениях пока работают только через телеграм, так что лучше регаться через него :) )</span>
            <telegram-login></telegram-login>
        </div>
        <legal-component></legal-component>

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
        hints: JSON.parse(localStorage.getItem('hints')),
        temporaryUserId: localStorage.getItem('temporaryUserId')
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
        this.sendLog('reg/login')
      },
      reg () {
        const data = JSON.stringify({
          email: this.email,
          nick: this.login,
          plainPassword: this.password,
          agreeTerms: 1,
          firstFacts: JSON.parse(localStorage.getItem('firstFacts')),
          utmUser: this.temporaryUserId
        })
        this.$store.dispatch('auth/registration', data)
          .then(() => this.$router.push('/fact'))
          .catch((error) => {
            this.text = error
            this.showModal = true
          })
        this.sendLog('reg/reg')
      },
      sendLog (action) {
        let logData = {
          temporaryUserId: this.temporaryUserId,
          action: action
        }
        this.axios.post(localStorage.getItem('url') + 'log/create', JSON.stringify(logData))
      }
    }
  }
</script>

