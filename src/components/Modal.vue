<template>
  <div id="modal">
    <div class="modal is-active">
      <div class="modal-background"></div>
      <div class="modal-content">
        <div class="box"><slot></slot></div>
      </div>
      <button class="modal-close" @click="$emit('close')"></button>
    </div>
  </div>
</template>

<script>
  export default {
    data () {
      return {
        showModal: false
      }
    },
    methods: {
      closeModalBack: function (ev) {
        console.log('closeModBack')
        this.showModal = false
      }
    },
    mounted () {
      console.log('mount')
      let modalBack = this.$el.querySelector('.modal-background')
      modalBack.addEventListener('click', this.closeModalBack)
    },
    beforeDestroy: function () {
      console.log('dest')
      let modalBack = this.$el.querySelector('.modal-background')
      modalBack.removeEventListener('click', this.closeModalBack)
    }
  }
</script>
