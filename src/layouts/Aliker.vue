<template>
    <div id="aliker" class="columns is-centered">
        <div id="background" class="column is-10-tablet is-8-desktop is-7-widescreen">
            <header id="header">
                <b-navbar type="is-dark" class="is-centered">
                    <template slot="brand">
                        <b-navbar-item @click="fact">
                            <span class="material-icons">home <button-component text="домой"></button-component></span>
                        </b-navbar-item>
                        <b-navbar-item @click="mates">
                            <span class="material-icons green">group <button-component text="мэтчи"></button-component></span>
                        </b-navbar-item>
                        <b-navbar-item @click="addFact">
                            <span class="material-icons">add_circle <button-component text="добавить факт"></button-component></span>
                        </b-navbar-item>

                        <b-navbar-item tag="router-link" :to="{ path: '/mates' }">
                            <span class="material-icons">chat  <button-component text="сообщения"></button-component></span>
                        </b-navbar-item>
                        <b-navbar-item tag="router-link" :to="{ path: '/profile' }">
                            <span class="material-icons">person <button-component text="профиль"></button-component></span>
                        </b-navbar-item>
                    </template>
                </b-navbar>
            </header>
            <div id="telegram-push-hint" class="columns is-centered">
                <div class="column is-6-tablet is-6-desktop is-6-widescreen">
                    <div class="has-background-danger-light box has-text-centered">
                        <span>
                            Если тебе кто-то напишет, уведомление придет в телеграм.
                            (Пока они работают только через телегу)
                            <br>
                            <a class="button is-link" href="https://t.me/AlikerRu_bot?start">подключить уведомления</a>
                        </span>
                    </div>
                </div>
            </div>
            <div id="main-content" class="columns is-centered">
                <div class="column is-6-tablet is-6-desktop is-6-widescreen">
                    <slot></slot>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
  export default {
    name: 'Aliker',
    data () {
      return {
        url: localStorage.getItem('url')
      }
    },
    computed: {
      balance () {
        return this.$store.state.auth.balance
      }
    },
    methods: {
      mates () {
        this.$router.push('mates')
      },
      fact () {
        this.$router.push('fact')
      },
      addFact () {
        this.$router.push('add-fact')
      },
      calculateScreenHeight () {
        let mainContent = document.getElementById('main-content')
        let screenHeight = window.innerHeight
        let headerHeight = document.getElementById('header').offsetHeight
        let telegramPushHintHeight = document.getElementById('telegram-push-hint').offsetHeight
        mainContent.style['max-height'] = (screenHeight - headerHeight - telegramPushHintHeight) + 'px'
        mainContent.style['overflow-y'] = 'auto'
      }
    },
    created () {
      this.$store.dispatch('auth/getBalance')
    },
    mounted () {
      this.calculateScreenHeight()
    }
  }
</script>

<style>
#main-content {
    max-height: 500px;
    overflow-y: auto;
}

#aliker {
    background-image: url("../../static/img/fon.png");
}

#background {
    background: white;
}

.navbar-burger {
    display: none;
}
</style>

