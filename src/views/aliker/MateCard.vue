<template>
    <div id="mate-card">
        <div class="box">
            <div class="columns is-mobile">
                <div class="column has-text-centered buttons">
                    <b-button type="is-primary" @click="sendMessage(alikerId)">написать пользователю {{
                            alikerId
                        }}
                    </b-button>
                </div>
            </div>
        </div>

        <div class="facts">
            <div class="box" v-if="'yours' in facts && facts.yours.length != 0">
                <div class="columns is-mobile">
                    <div class="column has-text-centered"><b>факты, которые написал пользователь №{{ alikerId }}:</b>
                    </div>
                </div>
                <div class="columns is-mobile">
                    <div class="column has-text-centered is-three-quarters">факт</div>
                    <div class="column has-text-centered is-one-quarter">твоя оценка</div>
                </div>
            </div>
            <div class="box" v-if="'yours' in facts && facts.yours.length != 0" v-for="fact in facts.yours">
                <div class="columns is-mobile">
                    <div class="column is-three-quarters">{{ fact.body }}</div>
                    <div class="column has-text-centered is-one-quarter">
                        <span v-if="fact.status == 'like'" class="material-icons green">thumb_up</span>
                        <span v-else-if="fact.status == 'same'" class="material-icons gold">star</span>
                    </div>
                </div>
            </div>

            <div class="box" v-if="'mine' in facts && facts.mine.length != 0">
                <div class="columns is-mobile">
                    <div class="column has-text-centered"><b>твои факты, которые понравились пользователю №{{
                            alikerId
                        }}:</b></div>
                </div>
                <div class="columns is-mobile">
                    <div class="column has-text-centered is-three-quarters">факт</div>
                    <div class="column has-text-centered is-one-quarter">его оценка</div>
                </div>
            </div>
            <div class="box" v-if="'mine' in facts && facts.mine.length != 0" v-for="fact in facts.mine">
                <div class="columns is-mobile">
                    <div class="column is-three-quarters">{{ fact.body }}</div>
                    <div class="column has-text-centered is-one-quarter">
                        <span v-if="fact.status == 'like'" class="material-icons green">thumb_up</span>
                        <span v-else-if="fact.status == 'same'" class="material-icons gold">star</span>
                    </div>
                </div>
            </div>

            <div class="box" v-if="'common' in facts && facts.common.length != 0">
                <div class="columns is-mobile">
                    <div class="column has-text-centered"><b>совпадающие оценки</b></div>
                </div>
                <div class="columns is-mobile">
                    <div class="column has-text-centered is-three-fifths">факт</div>
                    <div class="column has-text-centered is-one-fifth">твоя оценка</div>
                    <div class="column has-text-centered is-one-fifth">его оценка</div>
                </div>
            </div>
            <div class="box" v-if="'common' in facts && facts.common.length != 0" v-for="fact in facts.common">
                <div class="columns is-mobile">
                    <div class="column is-three-fifths">{{ fact.body }}</div>
                    <div class="column has-text-centered is-one-fifth">
                        <span v-if="fact.current_status == 'like'" class="material-icons green">thumb_up</span>
                        <span v-else-if="fact.current_status == 'same'" class="material-icons gold">star</span>
                        <span v-else-if="fact.current_status == 'dislike'" class="material-icons red">thumb_down</span>
                    </div>
                    <div class="column has-text-centered is-one-fifth">
                        <span v-if="fact.aliker_status == 'like'" class="material-icons green">thumb_up</span>
                        <span v-else-if="fact.aliker_status == 'same'" class="material-icons gold">star</span>
                        <span v-else-if="fact.aliker_status == 'dislike'" class="material-icons red">thumb_down</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="box">
            <div class="columns is-mobile">
                <div class="column has-text-centered buttons">
                    <b-button type="is-primary" @click="sendMessage(alikerId)" outlined>написать</b-button>
                </div>
            </div>
        </div>
    </div>
</template>


<script>
  export default {
    data () {
      return {
        alikerId: this.$route.query.mateId,
        facts: null,
        url: localStorage.getItem('url'),
        postBody: {
          alikerId: this.$route.query.mateId
        }
      }
    },
    methods: {
      getFacts () {
        const str = JSON.stringify(this.postBody)
        this.axios.post(this.url + 'reaction/get/match-detail', str)
          .then((response) => {
            this.facts = response.data.result
          })
          .catch((error) => {
            console.log(error)
          })
      },
      sendMessage (alikerId) {
        this.$router.push({
          path: '/messages',
          query: {
            alikerId: alikerId
          }
        })
      }
    },
    mounted () {
      this.getFacts()
    }
  }
</script>

<style>
  #mate-card {
    overflow-y: scroll
  }
  .facts {
      max-height: 500px;
      overflow-y: auto;
  }
</style>
