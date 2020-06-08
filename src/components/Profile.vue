<template>
  <section>
    <div class="box">
      <div class="container">
        <h3>Murr</h3>

        <div>Мэйты</div>
        <div>Мои заявки</div>

        <div class="buttons">
          <b-button type="is-primary" outlined @click="welcome">выход</b-button>

        </div>

      </div>
    </div>
  </section>
</template>

<script>
  export default {
    methods: {
      welcome () {
        this.$router.push('welcome')
      }
    }
  }
</script>
