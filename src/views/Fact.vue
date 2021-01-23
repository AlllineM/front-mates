<template>
  <div id="fact" class="fact">
    <br>
    <br>
    <br>
    <div class="container">
      <div class="columns is-mobile">
        <div class="column has-text-centered">
          <b-button type="is-text">
            <svg id="arrow-left-bold" class="inline-svg-icon main-icon"  @click="next">
              <use xlink:href="../../static/img/icons/sprite.svg#arrow-left-bold"></use>
            </svg>
          </b-button>
        </div>
        <div class="column has-text-centered">
          <b-button type="is-text">
            <svg id="arrow-left-bold" class="inline-svg-icon main-icon"  @click="same">
              <use xlink:href="../../static/img/icons/sprite.svg#arrow-left-bold"></use>
            </svg>
          </b-button>
        </div>
        <div class="column has-text-centered">
          <b-button type="is-text">
            <svg id="thumb-up-outline" class="inline-svg-icon main-icon" @click="like">
              <use xlink:href="../../static/img/icons/sprite.svg#thumb-up-outline"></use>
            </svg>
          </b-button>
        </div>
      </div>
    </div>
    <div class="box">
      <div class="container">
        <h4 class="subtitle has-text-centered">{{ fact }}</h4>
      </div>
    </div>
    <div class="container">
      <div class="columns is-mobile">
        <div class="column has-text-centered">
          <b-button type="is-text">
            <svg id="exclamation-thick" class="inline-svg-icon footer-icon" @click="showModal = true">
              <use xlink:href="../../static/img/icons/sprite.svg#exclamation-thick"></use>
            </svg>
          </b-button>
        </div>
        <div class="column has-text-centered">
          <b-button type="is-text">
            <svg id="content-copy" class="inline-svg-icon footer-icon" @click="showModal = true">
              <use xlink:href="../../static/img/icons/sprite.svg#content-copy"></use>
            </svg>
          </b-button>
        </div>
      </div>
    </div>

    <modal title="Title of the modal" v-show="showModal" @close="showModal = false">
      <div class="content">
        Наябедничать модератору. Вы уверены?
        <button class="is-success">Да</button>
        <button class="is-danger" >Нет</button>
      </div>
    </modal>
  </div>
</template>

<script>
  export default {
    name: 'fact',
    data () {
      return {
        fact: null,
        url: localStorage.getItem('url'),
        postBody: {
          fact_id: null,
          status: null
        },
        showModal: false
      }
    },
    methods: {
      getRundomFact () {
        this.axios.defaults.headers.common['Authorization'] = localStorage.getItem('token')
        this.axios.get(this.url + 'fact/get-random')
          .then((response) => {
            this.fact = response.data.result.body
            this.postBody.fact_id = response.data.result.id
          })
      },
      sentReaction () {
        const str = JSON.stringify(this.postBody)
        this.axios.post(this.url + 'reaction/add', str)
      },
      like () {
        this.postBody.status = 1
        this.sentReaction()
        this.getRundomFact()
      },
      next () {
        this.postBody.status = 0
        this.sentReaction()
        this.getRundomFact()
      },
      same () {
        this.postBody.status = 2
        this.sentReaction()
        this.getRundomFact()
      }
    },
    mounted () {
      this.getRundomFact()
    }
  }
</script>

<style>
  .main-icon {
    max-width: 30px;
    max-height: 50px;
  }
  #arrow-left-bold {
    fill: #7957d5;
  }
  #thumb-up-outline {
    fill: #23d160;
  }
  #exclamation-thick {
    fill: #ff3860;
  }
  #content-copy {
    fill: #ffdd57;
  }
</style>
