<template>
    <section>
        <div class="box">
            <div class="title">Профиль</div>
            <div class="container">
                <div class="box">
                    <div class="columns is-mobile">
                        <div class="column is-half">id:</div>
                        <div class="column is-half">{{ id }}</div>
                    </div>
                    <div class="columns is-mobile">
                        <div class="column is-half">email:</div>
                        <div class="column is-half">{{ email }}</div>
                    </div>
                </div>

                <div class="box">
                    <div class="column has-text-centered">
                        <b-button type="is-text" @click="mates()">
                            <span>рекомендации</span>
                        </b-button>
                    </div>
                    <div class="column has-text-centered">
                        <b-button type="is-text" @click="myFacts">
                            <span>мои факты</span>
                        </b-button>
                    </div>
                    <div class="column has-text-centered">
                        <b-button type="is-text" @click="myReactions">
                            <span>мои оценки</span>
                        </b-button>
                    </div>
                </div>

                <div class="column has-text-centered">
                    <b-button type="is-text" @click="logout()">
                        <span class="material-icons blue">logout</span>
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
      myReactions () {
        this.$router.push('my-reactions')
      },
      myFacts () {
        this.$router.push('my-facts')
      },
      mates () {
        this.$router.push('mates')
      }
    },
    mounted () {
      this.getProfileInfo()
    }
  }
</script>
