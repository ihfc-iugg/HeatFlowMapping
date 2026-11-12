<script setup>
import { onMounted, onUnmounted } from 'vue'

import MapControls from './MapControls.vue'
import MapLayers from './MapLayers.vue'

import { useMapStore } from '../stores/map.js'
import { useApplicationStore } from '@/core/stores/app.js'
import { initMap } from '@/domain/map/maplibregl.js'
import 'maplibre-gl-layer-control/style.css'
import { MAP } from '@/shared/constants/application.js'

const mapStore = useMapStore()
const app = useApplicationStore()

/**@description */
onMounted(() => {
  mapStore.map = initMap(MAP.divID)
})

/**
 * @description
 */
onUnmounted(() => {
  mapStore.removeMap()
  app.map = null
})
</script>

<template>
  <div
    :id="MAP.divID"
    class="column map flex-grow-1"
    style="background-color: black"
    ref="mapDivID"
  >
    <MapControls v-if="app.map" />
    <MapLayers v-if="app.map" />
  </div>
</template>

<style scoped>
@media all and (min-width: 500px) {
  .map {
    display: flex;
  }
}
</style>
