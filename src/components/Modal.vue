<template>
  <div id="modal">
    <div class="modal is-active">
      <div class="modal-background" @click="$emit('close')"></div>
        <div class="modal-content">
          <div class="box">
            <slot></slot>
          </div>
        </div>
        <button class="modal-close" @click="$emit('close')"></button>
    </div>
  </div>
</template>
