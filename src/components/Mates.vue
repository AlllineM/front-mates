<template>
  <div id="fact" class="fact">

    <div class="box">
      <div class="container">
        <div class="columns is-mobile">
          <div class="column has-text-centered">
            Джон Доу
          </div>
          <div class="column">7</div>
          <div class="column has-text-centered">
            <svg id="account-multiple" class="inline-svg-icon footer-icon"  @click="getMates">
              <use xlink:href="../../static/img/icons/sprite.svg#account-multiple"></use>
            </svg>
          </div>
        </div>
      </div>
    </div>
    <div class="box">
      <div class="container">
        <span class="has-text-centered">Джон Доу  5 совпадений      Заявка</span>
      </div>
    </div>    <div class="box">
    <div class="container">
      <span class="has-text-centered">Джон Доу  5 совпадений      Заявка</span>
    </div>
  </div>    <div class="box">
    <div class="container">
      <span class="has-text-centered">Джон Доу  5 совпадений      Заявка</span>
    </div>
  </div>
    <div class="box">
      <div class="container">
        <span class="has-text-centered">Джон Доу  5 совпадений      Заявка</span>
      </div>
    </div>

  </div>
</template>


<script>
  export default {
    name: 'mates',
    data () {
      return {
        fact: null,
        url: 'https://192.168.0.32:8000/',
        postBody: {
          user_id: 51
        }
      }
    },
    methods: {
      getMates () {
        const str = JSON.stringify(this.postBody)
        this.axios.post(this.url + 'mate/get/list', str)
          .then((response) => {
            console.log(response)
          })
          .catch((error) => {
            console.log(error)
          })
      }
    }
  }
</script>
