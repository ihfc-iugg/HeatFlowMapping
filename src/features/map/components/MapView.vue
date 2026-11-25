<script setup>
import { onMounted, onUnmounted, computed, watch } from 'vue'

import MapControls from './MapControls.vue'

import { useAttributeFilterStore } from '@/shared/stores/attributeFilter.js'
import { useSpatialFilterStore } from '@/shared/stores/spatialFilter.js'
import { useMaplibreStore } from '@/shared/stores/maplibre.js'
import { initMap } from '@/domain/maplibre/map/map.js'
import { composeFilterExpression } from '@/domain/maplibre/styling/filter/buildFilterExpressions.js'
import { useLayerRegistry } from '../composables/useLayerRegistry.js'
import { MAP } from '@/shared/constants/application.js'
import { GHFDB } from '@/shared/constants/geoData.js'
import { BASEMAPS, CRUST1 } from '@/shared/constants/geoData.js'

const maplibre = useMaplibreStore()
const attributeFilter = useAttributeFilterStore()
const spatialFilter = useSpatialFilterStore()

const expressions = computed(() => [...attributeFilter.expressions, ...spatialFilter.expressions])

watch(expressions, (value) => {
  const expr = composeFilterExpression(value)

  maplibre.map.setFilter(GHFDB.R2024.id, expr)
})

/**
 * @description
 */
onMounted(() => {
  maplibre.map = initMap(MAP.divID)
  maplibre.map.on('load', () => {
    const { addBaseMapsToRegistry, addCrust1ToRegistry } = useLayerRegistry(maplibre.map)
    addBaseMapsToRegistry(BASEMAPS)
    addCrust1ToRegistry(CRUST1)
  })
})

/**
 * @description
 */
onUnmounted(() => {
  maplibre.removeMap()
  maplibre.map = null
})
</script>

<template>
  <div
    :id="MAP.divID"
    class="column map flex-grow-1"
    style="background-color: black"
    ref="mapDivID"
  >
    <MapControls v-if="maplibre.map" />
  </div>
</template>

<style scoped>
@media all and (min-width: 500px) {
  .map {
    display: flex;
  }
}
</style>
