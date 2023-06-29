<template>
    <div>
        <div class="columns is-mobile">
            <div class="column has-text-centered squashed legal">
                <span>
                    регистрируясь на сайте, вы соглашаетесь с
                    <a @click="showAgreement">пользовательским соглашением</a> и
                    <a @click="showPrivacy">политикой конфиденциальности</a>
                </span>
            </div>
        </div>
        <modal v-show="showAgreementModal" @close="showAgreementModal = false">
            <agreement-component></agreement-component>
        </modal>
        <modal v-show="showPrivacyModal" @close="showPrivacyModal = false">
            <privacy-component></privacy-component>
        </modal>
    </div>
</template>

<script>
export default {
  data () {
    return {
      showAgreementModal: false,
      showPrivacyModal: false
    }
  },
  methods: {
    showAgreement () {
      this.showAgreementModal = true
    },
    showPrivacy () {
      this.showPrivacyModal = true
    }
  }
}
</script>
<style>
.squashed {
    padding-bottom: 0px;
    padding-top: 0px;
    font-size: small;
}

.legal {
    margin-right: 5px;
    margin-left: 5px;
}
</style>
