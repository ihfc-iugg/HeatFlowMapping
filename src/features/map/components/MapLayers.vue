<script setup>
import { onMounted } from 'vue'
import { useApplicationStore } from '@/core/stores/app.js'
import 'maplibre-gl-layer-control/style.css'
import { createLayerRegistry } from '@/domain/map/layerRegistry.js'
import { BASEMAPS } from '@/shared/constants/geoData.js'

const app = useApplicationStore()

/**@description */
onMounted(() => {
  app.map.on('load', () => {
    const layerRegistry = createLayerRegistry(app.map)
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
