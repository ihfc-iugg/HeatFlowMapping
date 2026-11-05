<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

import { ScaleControl, FullscreenControl, NavigationControl, GlobeControl } from 'maplibre-gl'
import { FeatureInfoControl } from '@/shared/services/map/controls/FeatureInfoControl.js'
import { LegendControl } from '@/shared/services/map/controls/LegendControl.js'

import { useMapStore } from '../stores/map.js'
import { useApplicationStore } from '@/core/stores/app.js'
import { initMap } from '@/shared/services/map/maplibregl.js'
import { createControlRegistry } from '@/shared/services/map/controls/controlsRegistry.js'
import { LayerControl } from 'maplibre-gl-layer-control'
import 'maplibre-gl-layer-control/style.css'
import { GHFDB } from '@/shared/constants/geoData.js'
import { MAP } from '@/shared/constants/application.js'
import { createWHFDBAdapter } from '@/shared/services/map/controls/layerControlSetUp.js'
import { createLayerRegistry } from '@/shared/services/map/layerRegistry.js'
import { BASEMAPS } from '@/shared/constants/geoData.js'

const mapStore = useMapStore()
const app = useApplicationStore()
const BASEMAP_STYLE_URL = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json'

/**@description */
onMounted(() => {
  mapStore.map = initMap(MAP.divID)

  app.map.on('load', () => {
    const layerRegistry = createLayerRegistry(app.map)
    for (const [key, value] of Object.entries(BASEMAPS)) {
      layerRegistry.add(value)
    }

    const adapter = createWHFDBAdapter(app.map)
    app.controls.add(
      'layerControl',
      new LayerControl({
        collapsed: false,
        panelWidth: 340,
        panelMinWidth: 240,
        panelMaxWidth: 960,
        enableContextMenu: false,
        showStyleEditor: false, // set to false to unable removal of layers
        excludeLayers: [
          // exclude all terraDraw layers
          'td-polygon',
          'td-polygon-outline',
          'td-linestring',
          'td-point',
          'td-point-marker'
        ],
        basemapStyleUrl: BASEMAP_STYLE_URL, // Enables reliable basemap vs user layer detection
        customLayerAdapters: [adapter],
        layerStates: Object.fromEntries(
          adapter.getLayerIds().map((id) => [id, { name: adapter.getName(id) }])
        )
      })
    )
  })
  app.controls = createControlRegistry(mapStore.map)
  app.controls.add('scale', new ScaleControl())
  app.controls.add('fullScreen', new FullscreenControl())
  app.controls.add('navigation', new NavigationControl())
  app.controls.add('globe', new GlobeControl())
  app.controls.add('featureInfo', new FeatureInfoControl({ layer: GHFDB.R2024.id }))
  app.controls.add('legend', new LegendControl({ layer: GHFDB.R2024.id }), 'bottom-right')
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
  ></div>
</template>

<style scoped>
@media all and (min-width: 500px) {
  .map {
    display: flex;
  }
}
</style>
