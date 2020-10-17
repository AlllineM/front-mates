<template>
  <div id="app">
      <router-view/>
  </div>
</template>

<script>
  export default {
    computed: {
      layout () {
        let temp = this.$route.meta.layout || 'welcome-layout'
        console.log(this.$route.meta.layout)
        return temp
      }
    }
  }
</script>
<style></style>
