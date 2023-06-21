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
                        <div class="has-background-danger-light box has-text-centered">
                            <span>
                                Если тебе кто-то напишет, уведомление придет в телеграм.
                                (Пока они работают только через телегу)
                                <br>
                                <a class="button is-link" href="https://t.me/AlikerRu_bot?start">подключить уведомления</a>
                            </span>
                        </div>
                        <slot></slot>
                    </div>
                </div>
            </div>
            <footer class="footer">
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
      }
    },
    created () {
      this.$store.dispatch('auth/getBalance')
    },
    mounted () {
      console.log('------------------')
      let screenHeight = window.innerHeight
      console.log(screenHeight)
      console.log('------------------')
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

.footer {
    flex-shrink: 0;
    padding: 1.3rem;
    background-color: #f5f5f5;
}

.navbar-burger {
    display: none;
}
</style>

