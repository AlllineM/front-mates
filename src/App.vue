<template>
  <div id="app">
    <header>
      <div class="box">
        <b-navbar type="is-light">
          <template slot="brand">
            <b-navbar-item tag="router-link" :to="{ path: '/' }">
              <img
                src="../static/img/Murr.jpg"
                alt="Murr!"
              >
            </b-navbar-item>
            <b-navbar-item>1456 рейтинг</b-navbar-item>
            <b-navbar-item>15000 баланс</b-navbar-item>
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
      </div>
    </header>


    <main>
      <router-view></router-view>
    </main>

    <section class="section">
      <div class="container">
        <div class="columns is-mobile">
          <div class="column">
            <b-button @click="next">skip</b-button>
          </div>
          <div class="column"></div>
          <div class="column">
            <b-button @click="like">like</b-button>
          </div>
        </div>
      </div>
    </section>

    <footer class="footer">
      <div class="content has-text-centered">
        <div>Icons made by <a href="https://www.flaticon.com/authors/freepik" title="Freepik">Freepik</a> from <a href="https://www.flaticon.com/"     title="Flaticon">www.flaticon.com</a></div><div>Icons made by <a href="https://www.flaticon.com/authors/dinosoftlabs" title="DinosoftLabs">DinosoftLabs</a> from <a href="https://www.flaticon.com/"     title="Flaticon">www.flaticon.com</a></div><div>Icons made by <a href="https://www.flaticon.com/authors/vectors-market" title="Vectors Market">Vectors Market</a> from <a href="https://www.flaticon.com/"     title="Flaticon">www.flaticon.com</a></div><div>Icons made by <a href="https://www.flaticon.com/authors/kiranshastry" title="Kiranshastry">Kiranshastry</a> from <a href="https://www.flaticon.com/"     title="Flaticon">www.flaticon.com</a></div><div>Icons made by <a href="https://www.flaticon.com/authors/pixelmeetup" title="Pixelmeetup">Pixelmeetup</a> from <a href="https://www.flaticon.com/"     title="Flaticon">www.flaticon.com</a></div><div>Icons made by <a href="https://www.flaticon.com/authors/pixel-perfect" title="Pixel perfect">Pixel perfect</a> from <a href="https://www.flaticon.com/"     title="Flaticon">www.flaticon.com</a></div><div>Icons made by <a href="https://www.flaticon.com/authors/good-ware" title="Good Ware">Good Ware</a> from <a href="https://www.flaticon.com/"     title="Flaticon">www.flaticon.com</a></div>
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

</style>
