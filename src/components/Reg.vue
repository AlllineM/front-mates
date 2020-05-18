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
    methods: {
      login () {
        this.$router.push('login')
      }
    }
  }
</script>
