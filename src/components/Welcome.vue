<template>
  <section>
    <div class="box">
      <div class="container">

        <div class="buttons">
          <b-button type="is-primary" outlined  @click="login">войти</b-button>
          или

          <b-button type="is-primary" outlined  @click="reg">зарегистрироваться</b-button>
        </div>

      </div>
    </div>
  </section>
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
