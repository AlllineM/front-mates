<template>
    <span v-if="notMobile" class="is-family-primary has-text-dark is-size-5">{{text}}</span>
</template>


<script>
export default {
  data () {
    return {
      notMobile: false
    }
  },
  props: ['text'],
  methods: {
    onResize () {
      this.notMobile = window.innerWidth >= 768
    }
  },
  created () {
    window.addEventListener('resize', this.onResize)
    this.onResize()
  },
  destroyed () {
    window.removeEventListener('resize', this.onResize)
  }
}
</script>
