<template>
  <div id="welcome">
    <figure class="image is-128x128">
      <img src="../../static/img/logo.png">
    </figure>
    <span v-if="isLoggedIn"> | <a @click="logout">Logout</a></span>
    <slot/>
  </div>
</template>

<script>
  export default {
    name: 'Welcome',
    computed: {
      isLoggedIn: function () {
        console.log(this.$store.getters.isLoggedIn)
        return this.$store.getters.authStatus
      }
    },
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

<style>
  #welcome {
    background-image: url("../../static/img/fon.png");
    background-size: cover;
  }
</style>
