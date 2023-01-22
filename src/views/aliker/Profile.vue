<template>
  <section>
    <div class="box">
      <div class="container">
        <div>
          мой id: {{ id }}
          email: {{ email }}
        </div>
        <div class="buttons">
          <b-button type="is-text">
            <span class="material-icons red" @click="myFacts()">thumb_down</span>
          </b-button>
          <b-button type="is-text">
            <span class="material-icons blue" @click="logout()">logout</span>
          </b-button>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
  export default {
    data () {
      return {
        url: localStorage.getItem('url'),
        email: null,
        id: null
      }
    },
    methods: {
      logout: function () {
        this.axios.defaults.headers.common['Authorization'] = localStorage.getItem('token')
        this.axios.get(this.url + 'user/get/loguot')
          .then(() => {
            this.$store.dispatch('auth/logout')
              .then(() => {
                this.$router.push('/welcome')
              })
          })
      },
      getProfileInfo () {
        this.axios.defaults.headers.common['Authorization'] = localStorage.getItem('token')
        this.axios.get(this.url + 'user/get/profile-info')
          .then((response) => {
            this.email = response.data.result.email
            this.id = response.data.result.id
          })
      },
      requests () {
        this.$router.push('requests')
      },
      chats () {
        this.$router.push('requests')
      },
      myFacts () {
        this.$router.push('my-facts')
      }
    },
    mounted () {
      this.getProfileInfo()
    }

  }
</script>

<style>
  .material-icons.orange {
    color: #ff8200;
  }
  .material-icons.green {
    color: #23d160;
  }
  .material-icons.red {
    color: #ff4040;
  }
  .material-icons.gold {
    color: #ffd700;
  }
  .material-icons.blue {
    color: #7957d5;
  }
</style>
