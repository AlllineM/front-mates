<template>
    <div id="telegram-login">
    </div>
</template>

<script>
export default {
  methods: {
    onTelegramAuth (user) {
      alert('Logged in as ' + user.first_name + ' ' + user.last_name + ' (' + user.id + (user.username ? ', @' + user.username : '') + ')')
    }
  },
  mounted () {
    let telegram = document.getElementById('telegram-login')
    console.log(telegram)
    let recaptchaScript = document.createElement('script')
    recaptchaScript.setAttribute('src', 'https://telegram.org/js/telegram-widget.js?22')
    recaptchaScript.setAttribute('data-telegram-login', 'AlikerRu_bot')
    recaptchaScript.setAttribute('data-size', 'medium')
    recaptchaScript.setAttribute('data-onauth', 'onTelegramAuth(user)')
    recaptchaScript.setAttribute('data-request-access', 'write')
    telegram.appendChild(recaptchaScript)
  }
}
</script>
