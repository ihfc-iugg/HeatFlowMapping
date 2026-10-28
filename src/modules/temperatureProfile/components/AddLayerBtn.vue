<script setup>
import { useTemperatureProfileStore } from '../stores/temperatureProfile'

const tempProfile = useTemperatureProfileStore()
</script>

<template>
  <div class="d-grid justify-content-md-center">
    <button
      type="button"
      class="btn rounded-pill btn-outline-success"
      @click="
        tempProfile.addLayer(
          null,
          null,
          null,
          null,
          2.3,
          100,
          2,
          'Layer' + (tempProfile.layers.length + 1)
        )
      "
    >
      <small>+ Add Layer</small>
    </button>
  </div>
</template>

<style></style>
