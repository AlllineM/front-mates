<template>
    <div class="container">
        <br><br><br>
        <div class="columns is-mobile">
            <div class="column has-text-centered is-outlined">
                <a type="is-text is-size-4" @click="singUp()">регистрация</a>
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
b-button {
    color: #ff8200;
    text-decoration: none;
}

b-button:visited {
    color: #ff8200;
}

b-button:active {
    color: #ff8200;
}
</style>
