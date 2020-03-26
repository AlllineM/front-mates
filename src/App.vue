<template>
  <div id="app">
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
              <svg id="star" class="inline-svg-icon nav-icon" @click="next">
                <use xlink:href="../../static/img/icons/sprite.svg#star"></use>
              </svg>
              1456
            </b-navbar-item>
            <b-navbar-item>
              <svg id="circle-multiple" class="inline-svg-icon nav-icon" @click="next">
                <use xlink:href="../../static/img/icons/sprite.svg#circle-multiple"></use>
              </svg>
              15000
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

    <section class="section">
      <div class="container">
        <div class="columns is-mobile">
          <div class="column">
            <b-button>Добавить факт</b-button>
          </div>
          <div class="column">Мэйты</div>
          <div class="column"></div>
        </div>
      </div>
    </section>

    <footer class="footer">
      <div class="content has-text-centered">
      </div>
    </footer>

  </div>
</template>

<script>
export default {
  name: 'app'
}
</script>

<style>
  .nav-icon {
    max-width: 20px;
    max-height: 20px;
    margin-right: 5px;
  }
  #star {
    fill: #ffd800
  }
  #circle-multiple {
    fill: #ffd800
  }
</style>
