<template>
  <div id="app" v-on:timeupdate="update">
    <div id="wrapper">

    <header>
        <b-navbar type="is-light">
          <template slot="brand">
            <b-navbar-item tag="router-link" :to="{ path: '/' }">
              <img
                src="../static/img/Murr.jpg"
                alt="Murr!"
              >
            </b-navbar-item>
            <b-navbar-item>
              <svg id="star" class="inline-svg-icon nav-icon">
                <use xlink:href="../../static/img/icons/sprite.svg#star"></use>
              </svg>
              {{ rating }}
            </b-navbar-item>
            <b-navbar-item>
              <svg id="circle-multiple" class="inline-svg-icon nav-icon">
                <use xlink:href="../../static/img/icons/sprite.svg#circle-multiple"></use>
              </svg>
              {{ balance }}
            </b-navbar-item>
          </template>
          <template slot="start">
            <b-navbar-item href="#">Профиль</b-navbar-item>
            <b-navbar-item href="#">Настройки</b-navbar-item>
            <b-navbar-item href="#">О проекте</b-navbar-item>
          </template>

          <template slot="end">
            <b-navbar-item tag="div">
              <div class="buttons">
                <a class="button is-primary">
                  <strong>Зарегистрироваться</strong>
                </a>
                <a class="button is-light">Войти</a>
              </div>
            </b-navbar-item>
          </template>
        </b-navbar>
    </header>

      <main>
        <router-view></router-view>
      </main>

    </div>
    <footer class="footer">
        <div class="container">
          <div class="columns is-mobile">
            <div class="column has-text-centered">
              <svg id="exclamation-thick" class="inline-svg-icon footer-icon">
                <use xlink:href="../../static/img/icons/sprite.svg#exclamation-thick"></use>
              </svg>
            </div>
            <div class="column has-text-centered">
              <svg id="content-copy" class="inline-svg-icon footer-icon">
                <use xlink:href="../../static/img/icons/sprite.svg#content-copy"></use>
              </svg>
            </div>
            <div class="column has-text-centered">
              <svg id="account-multiple" class="inline-svg-icon footer-icon"  @click="mates">
                <use xlink:href="../../static/img/icons/sprite.svg#account-multiple"></use>
              </svg>
            </div>
            <div class="column has-text-centered">
              <svg id="plus-circle" class="inline-svg-icon footer-icon">
                <use xlink:href="../../static/img/icons/sprite.svg#plus-circle"></use>
              </svg>
            </div>
          </div>
        </div>
    </footer>
  </div>

</template>

<script>
export default {
  name: 'app',
  data () {
    return {
      balance: 15000,
      rating: 123
    }
  },
  methods: {
    mates () {
      this.$router.push('mates')
    },
    update (id) {
      console.log('qq')
    }
  }
}
</script>

<style>
  .nav-icon {
    max-width: 20px;
    max-height: 20px;
    margin-right: 5px;
  }
  .footer-icon {
    max-width: 25px;
    max-height: 25px;
  }
  #star {
    fill: #ffd800
  }
  #circle-multiple {
    fill: #ffd800
  }
  #account-multiple {
    fill: #23d160
  }
  #plus-circle {
    fill: #7957d5
  }
  #exclamation-thick {
    fill: #ff3860;
  }
  #content-copy {
    fill: #ffdd57;
  }
  html, body, #app {
    height: 100%;
  }
  #app {
    display: flex;
    flex-direction: column;
  }
  #wrapper {
    flex: 1 0 auto;
  }
  .footer {
    flex-shrink: 0;
    padding: 1.3rem;
    background-color: #f5f5f5;
  }
</style>
