<template>
    <div class="container">
        <br><br><br>
        <div class="columns is-mobile">
            <div class="column has-text-centered is-outlined">
                <a @click="singUp">регистрация</a>
            </div>
        </div>
        <div class="columns is-mobile">
            <div class="column has-text-centered">
                <a @click="singIn">вход</a>
            </div>
        </div>
    </div>
</template>

<script>
export default {
  methods: {
    singIn () {
      this.$router.push('login')
    },
    singUp () {
      this.$router.push('reg')
    }
  }
}
</script>

<style>
a {
    color: #ff8200;
    font-size: 25px;
}

a:visited {
    color: #ff8200;
}

a:active {
    color: #ff8200;
}
</style>
