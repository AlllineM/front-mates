<template>
  <section>
    <div class="box">
      <div class="container">
        <div class="buttons">
          <b-button type="is-primary" outlined @click="logout">выход</b-button>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
  export default {
    methods: {
      logout: function () {
        this.$store.dispatch('auth/logout')
          .then(() => {
            this.$router.push('/welcome')
          })
      },
      requests () {
        this.$router.push('requests')
      }
    }
  }
</script>
