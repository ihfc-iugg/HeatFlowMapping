<script setup>
import { onMounted } from 'vue'
import { useMaplibreStore } from '@/shared/stores/maplibre'
import 'maplibre-gl-layer-control/style.css'
import { createLayerRegistry } from '@/domain/map/layerRegistry.js'
import { BASEMAPS } from '@/shared/constants/geoData.js'

const maplibre = useMaplibreStore()

/**@description */
onMounted(() => {
  maplibre.map.on('load', () => {
    const layerRegistry = createLayerRegistry(maplibre.map)
    for (const [key, value] of Object.entries(BASEMAPS)) {
      layerRegistry.add(value)
    }
  })
})
</script>

<template>
  <div></div>
</template>

<style scoped></style>
