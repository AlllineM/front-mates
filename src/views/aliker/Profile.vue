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
          <button-component><span @click="mates()">рекомендации</span></button-component>
          <button-component><span @click="myFacts()">мои факты</span></button-component>
          <button-component><span @click="myReactions()">мои оценки</span></button-component>
        </div>

        <button-component><span class="material-icons blue" @click="logout()">logout</span></button-component>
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
