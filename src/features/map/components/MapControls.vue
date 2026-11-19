<script setup>
import { onMounted } from 'vue'

import { ScaleControl, FullscreenControl, NavigationControl, GlobeControl } from 'maplibre-gl'
import { FeatureInfoControl } from '@/domain/map/controls/FeatureInfoControl.js'
import { LegendControl } from '@/domain/map/controls/LegendControl.js'

import { useMaplibreStore } from '@/shared/stores/maplibre.js'
import { createControlRegistry } from '@/domain/map/controls/controlsRegistry.js'
import { LayerControl } from 'maplibre-gl-layer-control'
import 'maplibre-gl-layer-control/style.css'
import { GHFDB } from '@/shared/constants/geoData.js'
import { createWHFDBAdapter } from '@/domain/map/controls/layerControlSetUp.js'

const maplibre = useMaplibreStore()
const BASEMAP_STYLE_URL = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json'

/**@description */
onMounted(() => {
  maplibre.map.on('load', () => {
    const adapter = createWHFDBAdapter(maplibre.map)
    maplibre.controls.add(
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
  maplibre.controls = createControlRegistry(maplibre.map)
  maplibre.controls.add('scale', new ScaleControl())
  maplibre.controls.add('fullScreen', new FullscreenControl())
  maplibre.controls.add('navigation', new NavigationControl())
  maplibre.controls.add('globe', new GlobeControl())
  maplibre.controls.add('featureInfo', new FeatureInfoControl({ layer: GHFDB.R2024.id }))
  maplibre.controls.add('legend', new LegendControl({ layer: GHFDB.R2024.id }), 'bottom-right')
})
</script>

<template>
  <div></div>
</template>

<style scoped></style>
