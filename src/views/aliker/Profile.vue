<template>
  <section>
    <div class="box">
      <div class="container">
        <div class="columns is-mobile">
          <div class="column has-text-centered"><b>мой id:</b> {{ id }}</div>
          <div class="column has-text-centered"><b>email:</b> {{ email }}</div>
          <button-component><span class="material-icons blue" @click="logout()">logout</span></button-component>
        </div>
        <div class="columns is-mobile">
          <button-component><span @click="myFacts()">мои факты</span></button-component>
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
