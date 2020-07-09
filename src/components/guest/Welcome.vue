<template>
  <div id="welcome">
    <figure class="image is-128x128">
      <img src="../../../static/img/logo.png">
    </figure>

        <div class="buttons">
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
  #welcome {
    background-image: url("../../../static/img/fon.png");
    background-size: cover;
  }
</style>
