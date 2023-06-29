<template>
  <div id="modal">
    <div class="modal is-active">
      <div class="modal-background" @click="$emit('close')"></div>
        <div class="modal-content columns is-centered">
          <div class="box column is-6-tablet is-5-desktop is-3-widescreen">
            <slot></slot>
          </div>
        </div>
        <button class="modal-close is-large" @click="$emit('close')"></button>
    </div>
  </div>
</template>
