<template>
  <div id="app">
    <component :is="layout">
      <router-view/>
    </component>
  </div>
</template>

<script>
export default {
  computed: {
    layout () {
      // добавить 404
      return this.$route.meta.layout || 'welcome-layout'
    }
  }
}
</script>

<style></style>
