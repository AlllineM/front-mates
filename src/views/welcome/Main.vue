<template>
  <div class="container">
    <br><br><br>
    <div class="columns is-mobile">
      <div class="column has-text-centered">
          <span>
            <a @click="logout">регистрация</a>
          </span>
      </div>
    </div>
    <div class="columns is-mobile">
      <div class="column has-text-centered">
          <span>
            <a @click="logout">вход</a>
          </span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  methods: {
    logout: function () {
      this.$store.dispatch('logout')
        .then(() => {
          this.$router.push('/login')
        })
    }
  }
}
</script>

