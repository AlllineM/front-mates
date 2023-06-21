<template>
    <div id="aliker" class="columns is-centered">
        <div id="background" class="column is-10-tablet is-8-desktop is-7-widescreen">
            <div id="wrapper">
                <header>
                    <b-navbar type="is-light">
                        <template slot="brand">
                            <b-navbar-item tag="router-link" :to="{ path: '/profile' }">
                                <span class="material-icons green">person <button-component text="профиль"></button-component></span>
                            </b-navbar-item>
                            <b-navbar-item tag="router-link" :to="{ path: '/mates' }">
                                <unread-message></unread-message>  <button-component text="сообщения"></button-component></span>
                            </b-navbar-item>
                        </template>
                    </b-navbar>
                </header>
                <div class="columns is-centered">
                    <div class="column is-6-tablet is-6-desktop is-6-widescreen">
                        <div id="telegram-push-hint" class="has-background-danger-light box has-text-centered">
                            <span>
                                Если тебе кто-то напишет, уведомление придет в телеграм.
                                (Пока они работают только через телегу)
                                <br>
                                <a class="button is-link" href="https://t.me/AlikerRu_bot?start">подключить уведомления</a>
                            </span>
                        </div>
                        <div id="main-content">
                            <slot></slot>
                        </div>
                    </div>
                </div>
            </div>
            <footer id="footer">
                <div class="container">
                    <div class="columns is-mobile">
                        <div class="column has-text-centered">
                            <b-button type="is-text" @click="fact">
                              <span class="material-icons blue">
                                  home <button-component text="домой"></button-component>
                            </span>
                            </b-button>
                        </div>

                        <div class="column has-text-centered">
                            <b-button type="is-text" @click="mates">
                               <span class="material-icons green">
                                  group <button-component text="мэтчи"></button-component>
                              </span>
                            </b-button>
                        </div>

                        <div class="column has-text-centered">
                            <b-button type="is-text" @click="addFact">
                                <span class="material-icons blue">
                                    add_circle <button-component text="добавить факт"></button-component>
                                </span>
                            </b-button>
                        </div>
                    </div>
                </div>
            </footer>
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
        let screenHeight = window.innerHeight
        let mainContent = document.getElementById('main-content')
        let footerHeight = document.getElementById('footer').offsetHeight
        let telegramPushHintHeight = document.getElementById('telegram-push-hint').offsetHeight
        console.log(screenHeight - footerHeight - telegramPushHintHeight)
        mainContent.style['max-height'] = (screenHeight - footerHeight - telegramPushHintHeight) + 'px'
        mainContent.style['overflow-y'] = 'auto'
        console.log(screenHeight)
      }
    },
    created () {
      this.$store.dispatch('auth/getBalance')
    }
  }
</script>

<style>
html, body, #aliker, #background {
    height: 100%;
}

#aliker {
    background-image: url("../../static/img/fon.png");
}

#background {
    background: white;
    display: flex;
    flex-direction: column;
}

#wrapper {
    flex: 1 0 auto;
}

#footer {
    flex-shrink: 0;
    padding: 1.3rem;
    background-color: #f5f5f5;
}

.navbar-burger {
    display: none;
}
</style>

