<script setup>
import { useTemperatureProfileStore } from '../stores/temperatureProfile'

const tempProfile = useTemperatureProfileStore()
</script>

<template>
  <div class="d-grid justify-content-md-center">
    <button
      type="button"
      class="btn rounded-pill btn-outline-success"
      @click="tempProfile.removeLayer()"
    >
      <small>- Remove Layer</small>
    </button>
  </div>
</template>

<style></style>
