<template>
  <section>
    <div class="box">
      <div class="container">
        <h3 class="title">вход</h3>

        <b-field label="телефон">
          <b-input type="phone"></b-input>
        </b-field>

        <b-field label="пароль">
          <b-input type="password" maxlength="30"></b-input>
        </b-field>

        <div class="buttons">
          <b-button type="is-primary" outlined>войти</b-button>
        </div>

      </div>
    </div>
  </section>
</template>
