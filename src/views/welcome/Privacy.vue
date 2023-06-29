<template>
    <div class="container">
        <br><br><br>
      <b>  <div class="columns is-mobile">
            <div class="column has-text-centered is-outlined">
                <telegram-login></telegram-login>
            </div>
        </div>
        <div class="columns is-mobile">
            <div class="column has-text-centered is-outlined">
                <span>Уведомления о личных сообщениях пока работают только через телеграм, так что лучше регаться через него :)</span>
            </div>
        </div>
        <div class="columns is-mobile">
            <div class="column has-text-centered is-outlined">
                <b-button type="is-primary" class="is-medium" outlined @click="singUp">регистрация</b-button>
            </div>
        </div>
        <div class="columns is-mobile">
            <div class="column has-text-centered">
                <b-button type="is-primary" class="is-medium" outlined @click="singIn">вход</b-button>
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
a {
    color: #ff8200;
    font-size: 25px;
}

a:visited {
    color: #ff8200;
}

a:active {
    color: #ff8200;
}
</style>
