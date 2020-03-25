<template>
  <div class="temp">

    <div class="tile is-ancestor">
      <div class="tile is-vertical is-8">
        <div class="tile">
          <div class="tile is-parent">
            <article class="tile is-child notification is-info">
              <p>{{ fact }}</p>

            </article>
          </div>
        </div>
      </div>


    </div>



    <footer class="footer">
      <div class="content has-text-centered">
        <p>
          Это мое приложение. Мурррк! :)
        </p>
      </div>
    </footer>
  </div>

</template>



<script>
  export default {
    name: 'temp',
    data () {
      return {
        fact: null
      }
    },
    mounted () {
      this.axios.get('https://192.168.0.32:8000/fact')
        .then(response => (this.fact = response.data))
    }
  }
</script>
