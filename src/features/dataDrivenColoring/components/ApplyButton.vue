<script setup>
import { useMaplibreStore } from '@/shared/stores/maplibre.js'
import { useLayerColoring } from '../composables/useLayerColoring.js'

const maplibre = useMaplibreStore()
const { applyColoringLogic } = useLayerColoring()

/**
 * @description
 */
function onCLick() {
  applyColoringLogic(maplibre.map)
}
</script>

<template>
  <div class="d-grid justify-content-md-center pt-2">
    <button type="button" class="btn rounded-pill btn-outline-success" @click="onCLick()">
      <small> Apply </small>
    </button>
  </div>
</template>

<style></style>
