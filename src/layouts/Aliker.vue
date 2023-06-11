<template>
  <div id="aliker" class="columns is-centered">
          <div id="background" class="column is-10-tablet is-8-desktop is-7-widescreen">
              <div id="wrapper">
                  <header>
                      <b-navbar type="is-light">
                          <template slot="brand">
                              <b-navbar-item tag="router-link" :to="{ path: '/profile' }">
                                  <span class="material-icons green">профиль person</span>
                              </b-navbar-item>
                              <b-navbar-item tag="router-link" :to="{ path: '/mates' }">
                                  <unread-message></unread-message>
                              </b-navbar-item>
                          </template>
                      </b-navbar>
                  </header>
                  <div class="columns is-centered">
                      <div class="column is-6-tablet is-6-desktop is-6-widescreen">
                          <slot></slot>
                      </div>
                  </div>
              </div>

              <footer class="footer">
                  <div class="container">
                      <div class="columns is-mobile">
                          <button-component>
                              <span class="material-icons blue" @click="fact">
                                  home
                                  <span class="is-family-primary has-text-dark is-size-5">домой</span>
                              </span>
                          </button-component>

                          <button-component>
                              <span class="material-icons green" @click="mates">
                                  group
                                  <span class="is-family-primary has-text-dark is-size-5">совпадения</span>
                              </span>
                          </button-component>

                          <button-component>
                              <span class="material-icons blue" @click="addFact">
                                  add_circle
                                  <span class="is-family-primary has-text-dark is-size-5">добавить факт</span>
                              </span>
                          </button-component>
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

