<template>
    <div id="idfact">
        <div class="box">
            <div class="container">
                <form v-on:submit.prevent="reg" novalidate>
                    <div v-if="error" class="alert alert-danger">
                        {{ error }}
                    </div>
                    Чтобы рекомендации были точнее, добавь факты о себе. По одному факту за раз.
                    После отправки они будут анонимно показываться другим людям. Те, кто их лайкнет, попадут к тебе в мэтчи.
                    <br>
                    <br>
                    Требования к содержанию:<br>
                    - текст должен быть осмысленным<br>
                    - запрещены политические темы в любых формах<br>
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
        error: null
      }
    },
    methods: {
      reg () {
        const str = JSON.stringify({
          body: this.body
        })
        this.axios
          .post(this.url + 'fact/add', str)
          .then((response) => {
            this.body = ''
            this.showModal = true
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

