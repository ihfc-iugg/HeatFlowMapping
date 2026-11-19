<script setup>
import { onMounted, onUnmounted, computed, watch } from 'vue'

import MapControls from './MapControls.vue'
import MapLayers from './MapLayers.vue'

import { useMaplibreStore } from '@/shared/stores/maplibre.js'
import { initMap } from '@/domain/map/maplibregl.js'
import 'maplibre-gl-layer-control/style.css'
import { MAP } from '@/shared/constants/application.js'
import { useAttributeFilterStore } from '@/shared/stores/attributeFilter.js'
import { useSpatialFilterStore } from '@/shared/stores/spatialFilter.js'
import { GHFDB } from '@/shared/constants/geoData.js'
import { composeFilterExpression } from '@/domain/map/filter/buildFilterExpressions.js'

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
    <MapLayers v-if="maplibre.map" />
  </div>
</template>

<style scoped>
@media all and (min-width: 500px) {
  .map {
    display: flex;
  }
}
</style>
