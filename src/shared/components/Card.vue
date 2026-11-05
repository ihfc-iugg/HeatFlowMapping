<script setup>
import { boolean } from 'mathjs'
import { defineProps } from 'vue'

const props = defineProps({
  id: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: false
  }
})
</script>

<template>
  <div class="card mt-1" :id="props.id">
    <div class="card-body">
      <p class="card-title fs-6 fw-bold" v-if="props.title">{{ props.title }}</p>
      <slot />
    </div>
  </div>
</template>

<style></style>
