<template>
  <section>
    <div class="box">
      <div class="container">
        <h3 class="title">регистрация</h3>

        <b-field label="телефон">
          <b-input type="phone"></b-input>
        </b-field>

        <b-field label="логин">
          <b-input maxlength="30"></b-input>
        </b-field>

        <b-field label="пароль">
          <b-input type="password" maxlength="30"></b-input>
        </b-field>

        <b-field label="пароль еще раз">
          <b-input type="password" maxlength="30"></b-input>
        </b-field>

        <div class="buttons">
          <b-button type="is-primary" outlined>зарегистрироваться</b-button>

          уже есть аккаунт?

          <b-button type="is-primary" outlined @click="login">войти</b-button>

        </div>

      </div>
    </div>
  </section>
</template>


<script>
  export default {
    data () {
      return {
        fact: null,
        url: 'http://192.168.0.102:8000/',
        postBody: {
          user_id: 51,
          fact_id: null,
          status: null
        }
      }
    },
    methods: {
      login () {
        this.$router.push('login')
      },
      getRundomFact () {
        this.axios.get(this.url + 'fact')
          .then((response) => {
            this.fact = response.data.body
            this.postBody.fact_id = response.data.id
          })
      },
      sentReaction () {
        const str = JSON.stringify(this.postBody)
        this.axios.post(this.url + 'reaction/add', str)
          .then((response) => {
            // this.$emit('upd', response.balance)
          })
          .catch((error) => {
            this.$emit('upd', 23423)
            console.log(error)
          })
      }
    },
    mounted () {
      this.getRundomFact()
    }
  }
</script>

