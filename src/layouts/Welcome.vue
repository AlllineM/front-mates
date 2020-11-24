<template>
  <div id="welcome">
    <div id="wrapper">
      <div class="columns is-mobile">
        <div class="column has-text-centered">
          <img id="logo" src="../../static/img/logo2.png">
        </div>
      </div>
      <div class="columns is-mobile">
        <div class="column has-text-centered">
          <span id="name">Aliker</span>
        </div>
      </div>
      <br><br><br>
      <div class="columns is-mobile">
        <div class="column has-text-centered">
          <span v-if="isLoggedIn">
            <a @click="logout">регистрация</a>
          </span>
        </div>
      </div>
      <div class="columns is-mobile">
        <div class="column has-text-centered">
          <span v-if="isLoggedIn">
            <a @click="logout">вход</a>
          </span>
        </div>
      </div>
      <div>
        <slot/>
      </div>
    </div>
    <footer class="footer"></footer>
  </div>
</template>

<script>
  export default {
    name: 'Welcome',
    computed: {
      isLoggedIn: function () {
        let temp = this.$store.getters['auth/isLoggedIn']
        console.log(temp)
        return temp
      },
      test: function () {
        console.log(this.$store.getters.isLoggedIn)
        return this.$store.state.auth.balance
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
  #logo {
    max-width: 60px;
    height: auto;
    margin-top: 70px;
  }
  #name {
    color: #ff8200;
    font-size: 40px;
  }
  html, body, #welcome {
    height: 100%;
  }
  #welcome {
    display: flex;
    flex-direction: column;
    background-image: url("../../static/img/fon.png");
    background-size: cover;
  }
  #wrapper {
    flex: 1 0 auto;
  }
  .footer {
    flex-shrink: 0;
    padding: 0;
  }
  a {
    color: #ff8200;
  }
  a:visited {
    color: #ff8200;
  }
  a:active {
    color: #ff8200;
  }
</style>
