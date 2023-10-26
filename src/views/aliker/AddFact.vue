<template>
    <div id="idfact">
        <div v-if="this.$store.state.guide.currentStep === 4 && (this.guide && this.guide.steps[this.$store.state.guide.currentStep] && this.guide.steps[this.$store.state.guide.currentStep].text)" class="column">
            <div class="notification">
                <div class="content">
                    <span v-html="this.guide.steps[this.$store.state.guide.currentStep].text"></span>
                </div>
            </div>
        </div>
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
            let currentStep = this.$store.state.guide.currentStep
            if (currentStep === 4) {
              this.$store.dispatch('guide/nextStep')
            }
            this.$router.push('fact')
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

