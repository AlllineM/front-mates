<template>
  <div id="app">
    <header>
      <b-navbar>
        <template slot="brand">
          <b-navbar-item tag="router-link" :to="{ path: '/' }">
            <img
              src="../static/img/Murr.jpg"
              alt="Murr!"
            >
          </b-navbar-item>
        </template>
        <template slot="start">
          <b-navbar-item href="#">
            Профиль
          </b-navbar-item>
          <b-navbar-item href="#">
            Настройки
          </b-navbar-item>
          <b-navbar-item href="#">
            О проекте
          </b-navbar-item>
        </template>

        <template slot="end">
          <b-navbar-item tag="div">
            <div class="buttons">
              <a class="button is-primary">
                <strong>Зарегистрироваться</strong>
              </a>
              <a class="button is-light">
                Войти
              </a>
            </div>
          </b-navbar-item>
        </template>
      </b-navbar>
    </header>
    <main>
      <router-view></router-view>
    </main>
  </div>
</template>

<script>
export default {
  name: 'app'
}
</script>

<style>

</style>
