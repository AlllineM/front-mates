<template>
  <div class="container">
    <br><br><br>
    <div class="columns is-mobile">
      <div class="column has-text-centered">
          <span>
            <a @click="singUp">регистрация</a>
          </span>
      </div>
    </div>
    <div class="columns is-mobile">
      <div class="column has-text-centered">
          <span>
            <a @click="singIn">вход</a>
          </span>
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

