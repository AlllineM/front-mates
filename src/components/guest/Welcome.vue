<template>
  <div id="welcome">
    <div id="pre-logo"></div>
    <div class="columns">
      <div class="column has-text-centered">
        <figure class="image is-128x128">
          <img src="../../../static/img/logo.png">
        </figure>
      </div>
    </div>
    <router-view></router-view>
    <div id="temp" class="buttons">
      <b-button type="is-dark" outlined  @click="login">войти</b-button>
      или

      <b-button type="is-dark" outlined  @click="reg">зарегистрироваться</b-button>
    </div>
  </div>
</template>

<script>
  export default {
    methods: {
      reg () {
        this.$router.push('reg')
      },
      login () {
        this.$router.push('login')
      }
    }
  }
</script>

<style>
  html {
    background: url("../../../static/img/fon.png") no-repeat center center fixed;
    -webkit-background-size: cover;
    -moz-background-size: cover;
    -o-background-size: cover;
    background-size: cover;
  }
  #pre-logo {
    height: 100px;
  }
</style>
