<template>
    <div id="aliker" class="columns is-centered">
        <div id="background" class="column is-10-tablet is-8-desktop is-7-widescreen">
            <header id="header">
                <b-navbar type="is-dark" class="is-centered" v-bind:class="isBackgroundHidden">
                    <template slot="brand">
                        <b-navbar-item @click="fact" v-bind:style="{ zIndex: guideHomeZindex }">
                            <span class="material-icons">home <button-component text="домой"></button-component></span>
                        </b-navbar-item>
                        <b-navbar-item id="matesHeaderButton" v-bind:style="{ zIndex: guideMatesZindex }" @click="mates">
                            <span class="material-icons green">group <button-component text="мэтчи"></button-component></span>
                        </b-navbar-item>
                        <b-navbar-item id="addFactHeaderButton" v-bind:style="{ zIndex: guideAddFactZindex }" @click="addFact">
                            <span class="material-icons">add_circle <button-component text="добавить факт"></button-component></span>
                        </b-navbar-item>

                        <b-navbar-item tag="router-link" :to="{ path: '/mates' }">
                            <span class="material-icons">chat  <button-component text="сообщения"></button-component></span>
                        </b-navbar-item>
                        <b-navbar-item tag="router-link" :to="{ path: '/profile' }">
                            <span class="material-icons">person <button-component text="профиль"></button-component></span>
                        </b-navbar-item>
                    </template>
                </b-navbar>
            </header>
            <div id="main-content" class="columns is-centered">
                <div class="column is-6-tablet is-6-desktop is-6-widescreen">
                    <slot></slot>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
  export default {
    name: 'Aliker',
    data () {
      return {
        url: localStorage.getItem('url'),
        currentStep: -1
      }
    },
    computed: {
      balance () {
        return this.$store.state.auth.balance
      },
      guideHomeZindex: function () {
        // без объявление переменной не работает, блять
        let currentStep = this.$store.state.guide.currentStep
        return currentStep === 8 ? 3 : 2
      },
      guideAddFactZindex: function () {
        // без объявление переменной не работает, блять
        let currentStep = this.$store.state.guide.currentStep
        return currentStep === 3 || currentStep === 4 ? 3 : 2
      },
      guideMatesZindex: function () {
        // без объявление переменной не работает, блять
        let currentStep = this.$store.state.guide.currentStep
        return currentStep >= 5 && currentStep <= 7 ? 3 : 2
      },
      isBackgroundHidden: function () {
        let currentStep = this.$store.state.guide.currentStep
        if (currentStep >= 3 && currentStep <= 8) {
          return 'hiddenBackgound'
        } else {
          return ''
        }
      }
    },
    methods: {
      mates () {
        // если во время обучения первый раз кликает на мэйтов
        let currentStep = this.$store.state.guide.currentStep
        if (currentStep === 5) {
          this.$store.dispatch('guide/nextStep')
        }
        this.$router.push('mates')
      },
      fact () {
        // если во время обучения первый раз кликает домой
        let currentStep = this.$store.state.guide.currentStep
        if (currentStep === 8) {
          this.$store.dispatch('guide/nextStep')
        }
        this.$router.push('fact')
      },
      addFact () {
        // если во время обучения первый раз кликает на "добавить факт"
        let currentStep = this.$store.state.guide.currentStep
        if (currentStep === 3) {
          this.$store.dispatch('guide/nextStep')
        }
        this.$router.push('add-fact')
      },
      calculateScreenHeight () {
        let mainContent = document.getElementById('main-content')
        let screenHeight = window.innerHeight
        let headerHeight = document.getElementById('header').offsetHeight
        let telegramPushHintHeight = document.getElementById('telegram-push-hint').offsetHeight
        mainContent.style['max-height'] = (screenHeight - headerHeight - telegramPushHintHeight) + 'px'
        mainContent.style['overflow-y'] = 'auto'
      }
    },
    created () {
      this.$store.dispatch('auth/getBalance')
    },
    mounted () {
      this.calculateScreenHeight()
    }
  }
</script>

<style>
html, body, #aliker, #background{
    height: 100%;
}

#aliker {
    background-image: url("../../static/img/fon.png");
}

#background {
    background: white;
}

.navbar-burger {
    display: none;
}
</style>

