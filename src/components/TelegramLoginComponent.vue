<template>
    <div id="telegram-login">
    </div>
</template>

<script>
export default {
  methods: {
    onTelegramAuth (user) {
      alert('Logged in as ' + user.first_name + ' ' + user.last_name + ' (' + user.id + (user.username ? ', @' + user.username : '') + ')')
      const data = JSON.stringify({
        id: user.id,
        username: user.username,
        first_name: user.first_name,
        last_name: user.last_name
      })
      console.log(data)
      // this.$store.dispatch('auth/loginFromTelegram', data)
    }
  },
  mounted () {
    let telegram = document.getElementById('telegram-login')
    let recaptchaScript = document.createElement('script')
    recaptchaScript.setAttribute('src', 'https://telegram.org/js/telegram-widget.js?22')
    recaptchaScript.setAttribute('data-telegram-login', 'AlikerRu_bot')
    recaptchaScript.setAttribute('data-size', 'medium')
    recaptchaScript.setAttribute('data-auth-url', 'http://localhost:7777/api/v.0/user/telegram/login')
    recaptchaScript.setAttribute('data-request-access', 'write')
    telegram.appendChild(recaptchaScript)
  }
}
</script>
