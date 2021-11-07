<template>
  <div id="aliker">
    <div id="wrapper">
      <header>
        <b-navbar type="is-light">
          <template slot="brand">
            <b-navbar-item tag="router-link" :to="{ path: '/profile' }">
              <img src="../../static/img/Murr.jpg" alt="Murr!">
            </b-navbar-item>
            <b-navbar-item>
              <svg id="circle-multiple" class="inline-svg-icon nav-icon">
                <use xlink:href="../../static/img/icons/sprite.svg#circle-multiple"></use>
              </svg>
              {{ balance }}
            </b-navbar-item>
             <b-navbar-item>
              <svg id="circle-multiple" class="inline-svg-icon nav-icon">
                <use xlink:href="../../static/img/icons/sprite.svg#circle-multiple"></use>
              </svg>
              {{ messages }}
            </b-navbar-item>
          </template>
        </b-navbar>
      </header>
      <div>
        <slot></slot>
      </div>
    </div>

    <footer class="footer">
      <div class="container">
        <div class="columns is-mobile">
          <div class="column has-text-centered">
            <b-button type="is-text">
              <svg id="plus-circle" class="inline-svg-icon footer-icon" @click="fact">
                <use xlink:href="../../static/img/icons/sprite.svg#home"></use>
              </svg>
            </b-button>
          </div>
          <div class="column has-text-centered">
            <b-button type="is-text">
              <svg id="account-multiple" class="inline-svg-icon footer-icon"  @click="mates">
                <use xlink:href="../../static/img/icons/sprite.svg#account-multiple"></use>
              </svg>
            </b-button>
          </div>
          <div class="column has-text-centered">
            <b-button type="is-text">
              <svg id="plus-circle" class="inline-svg-icon footer-icon" @click="addFact">
                <use xlink:href="../../static/img/icons/sprite.svg#plus-circle"></use>
              </svg>
            </b-button>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
  export default {
    name: 'Aliker',
    data () {
      return {
        messages: null,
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
      update (id) {
        console.log('qq')
      },
      getUnreadCount () {
        this.axios.defaults.headers.common['Authorization'] = localStorage.getItem('token')
        this.axios.get(this.url + 'message/get-unread-count')
          .then((response) => {
            this.messages = response.data.result
            console.log(this.messages)
          })
      }
    },
    created () {
      this.$store.dispatch('auth/getBalance')
    },
    mounted () {
      this.getUnreadCount()
    }
  }
</script>

<style>
  .nav-icon {
    max-width: 20px;
    max-height: 20px;
    margin-right: 5px;
  }
  .footer-icon {
    max-width: 25px;
    max-height: 25px;
  }
  #star, #circle-multiple {
    fill: #ffd800
  }
  #account-multiple {
    fill: #23d160
  }
  #plus-circle, #home {
    fill: #7957d5
  }
  html, body, #aliker {
    height: 100%;
  }
  #aliker {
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
</style>
