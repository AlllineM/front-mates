<template>
  <div id="welcome">
    <figure class="image is-128x128">
      <img src="../../static/img/logo.png">
    </figure>
    <slot/>
  </div>
</template>

<script>
  export default {
    name: 'Welcome'
  }
</script>

<style>
  #welcome {
    background-image: url("../../static/img/fon.png");
    background-size: cover;
  }
</style>
