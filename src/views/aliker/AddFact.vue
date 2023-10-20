<template>
    <div id="idfact">
        <div class="box">
            <div class="container">
                <form v-on:submit.prevent="reg" novalidate>
                    <div v-if="error" class="alert alert-danger">
                        {{ error }}
                    </div>
                    Твои факты будут анонимно показываться другим людям. Те, кто их лайкнет, попадут к тебе в мэтчи.
                    Чем больше фактов, тем точнее мэтчи
                    <br>
                    <br>
                    Требования к содержанию:<br>
                    - по одному факту за раз<br>
                    - текст должен быть осмысленным<br>
                    - запрещены политические темы<br>
                    <br>
                    <br>
                    <b-field label="Добавь факт о себе">
                        <b-input v-model="body" maxlength="200" type="textarea"></b-input>
                    </b-field>
                    <div class="buttons">
                        <b-button type="is-primary" native-type="submit" outlined>добавить</b-button>
                    </div>
                </form>
            </div>
        </div>
        <div class="column has-text-centered">
            <b-button type="is-text" @click="myFacts">
                <span>мои факты</span>
            </b-button>
        </div>
        <modal v-show="showModal" @close="showModal = false">
            <div class="content">
                Факт добавлен
            </div>
        </modal>
    </div>
</template>


<script>
  export default {
    data () {
      return {
        url: localStorage.getItem('url'),
        body: '',
        showModal: false,
        error: null,
        guide: JSON.parse(localStorage.getItem('guide'))
      }
    },
    methods: {
      nextGuideStep () {
        this.guide.currentStepNumber++
        localStorage.setItem('guide', JSON.stringify(this.guide))
      },
      reg () {
        const str = JSON.stringify({
          body: this.body
        })
        this.axios
          .post(this.url + 'fact/add', str)
          .then((response) => {
            this.body = ''
            this.showModal = true
            if (this.guide.currentStepNumber === 3) {
              this.nextGuideStep()
              this.$router.push('fact')
              this.$store.state.auth.guideMatesZindex = 3
              this.$store.state.auth.guideAddFactZindex = 2
            }
          })
          .catch((error) => {
            console.log(error)
          })
      },
      myFacts () {
        this.$router.push('my-facts')
      }
    }
  }
</script>

