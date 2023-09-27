<template>
    <section>
        <div class="has-text-centered">
            <span>(Уведомления о личных сообщениях пока работают только через телеграм, так что лучше регаться через него :) )</span>
            <telegram-login></telegram-login>
        </div>
        <legal-component></legal-component>
        <div class="container">
            <form v-on:submit.prevent="reg" novalidate>
                <div v-if="error" class="alert alert-danger">{{ error }}</div>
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
                    <b-input type="password" v-model="password" maxlength="20"></b-input>
                </b-field>
                <b-field>
                    <b-input type="hidden" v-model="csrf_token"></b-input>
                </b-field>
                <div class="columns">
                    <div class="column">
                        <b-button type="is-primary" outlined @click="singIn" :disabled="$v.$invalid">войти</b-button>
                    </div>
                </div>
                <br>
                <div class="columns">
                    <div class="column">
                        <span>нет аккаунта?</span>
                    </div>
                </div>
                <div class="columns">
                    <div class="column">
                        <b-button type="is-primary" outlined @click="reg">зарегистрироваться</b-button>
                    </div>
                </div>
            </form>
        </div>
        <modal v-bind:text="this.text" v-show="showModal" @close="showModal = false"></modal>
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
        showModal: false,
        text: null
      }
    },
    methods: {
      reg () {
        this.$router.push('reg')
        this.sendLog('login/reg')
      },
      sendLog (action) {
        let logData = {
          temporaryUserId: localStorage.getItem('temporaryUserId'),
          action: action
        }
        this.axios.post(localStorage.getItem('url') + 'log/create', JSON.stringify(logData))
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
            this.showModal = true
          })
        this.sendLog('login/login')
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
