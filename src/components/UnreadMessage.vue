<template>
  <div id="unread-message">
    <div v-if="cnt !== 0">
      <span class="material-icons orange">chat</span>
      <slot></slot>
      {{ cnt }}
    </div>
  </div>
</template>

<script>
export default {
  data () {
    return {
      url: localStorage.getItem('url'),
      cnt: null
    }
  },
  methods: {
    getUnreadCount () {
      this.axios.defaults.headers.common['Authorization'] = localStorage.getItem('token')
      this.axios.get(this.url + 'message/get-unread-general')
        .then((response) => {
          this.cnt = response.data.result.cnt
        })
    }
  },
  mounted () {
    // setInterval(() => {
    //   this.getUnreadCount()
    // }, 5000)
  }
}
</script>
