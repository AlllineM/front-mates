<template>
  <section>
    <div class="box">
      <div class="container">
        <h3 class="title">регистрация</h3>

        <b-field label="телефон">
          <b-input type="phone"></b-input>
        </b-field>

        <b-field label="логин">
          <b-input maxlength="30"></b-input>
        </b-field>

        <b-field label="Пароль">
          <b-input type="password" maxlength="30"></b-input>
        </b-field>

        <b-field label="Пароль еще раз">
          <b-input type="password" maxlength="30"></b-input>
        </b-field>

        <div class="buttons">
          <b-button type="is-primary" outlined>Зарегистрироваться</b-button>
        </div>

      </div>
    </div>
  </section>
</template>
