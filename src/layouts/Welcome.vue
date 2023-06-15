<template>
    <div id="welcome">
        <div id="wrapper">
            <br>
            <br>
            <br>
            <br>
            <br>
            <div class="columns is-mobile">
                <div class="column has-text-centered">
                    <span id="name">Алайкер</span>
                </div>
            </div>
            <div class="custom-card columns is-centered">
                <div class="column is-6-tablet is-4-desktop is-3-widescreen">
                    <slot/>
                </div>
            </div>
        </div>
        <footer class="footer"></footer>
    </div>
</template>

<script>
  export default {
    name: 'Welcome'
  }
</script>

<style>
#logo {
    max-width: 60px;
    height: auto;
    margin-top: 70px;
}

#name {
    color: #ff8200;
    font-size: 40px;
}

html, body, #welcome {
    height: 100%;
}

#welcome {
    display: flex;
    flex-direction: column;
    background-image: url("../../static/img/fon.png");
    background-size: cover;
}

#wrapper {
    flex: 1 0 auto;
}

.footer {
    flex-shrink: 0;
    padding: 0;
}

.custom-card {
    padding: 20px;
}
</style>
