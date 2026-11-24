<script setup>
import { onMounted } from 'vue'

import MapView from '@/features/map/components/MapView.vue'
import PanelSwitcherButtonGroup from '@/features/panelSwitcher/components/PanelSwitcherButtonGroup.vue'
import Offcanvase from '@/features/offcanvase/components/Offcanvase.vue'
import FilterPanelLayout from './FilterPanelLayout.vue'
import StatisticsPanelLayout from './StatisticsPanelLayout.vue'
import AnalysisPanelLayout from './AnalysisPanelLayout.vue'
import CursorLocation from '@/features/cursorLocation/components/CursorLocation.vue'
import PointAttributeTablePopup from '@/features/infoPopup/components/PointAttributeTablePopup.vue'
import LegendControlPanel from '@/features/legend/components/LegendControlPanel.vue'

import { useSchemaStore } from '@/shared/stores/schema.js'
import { useMaplibreStore } from '@/shared/stores/maplibre.js'
import { useDrawStore } from '@/shared/stores/draw.js'
import { useGhfdb } from '@/shared/composables/useGhfdb.js'
import { useGHFDBStore } from '@/shared/stores/ghfdb.js'
import { usePanelSwitcherStore } from '@/shared/stores/panelSwitcher.js'

import { CIRCLE } from '@/shared/constants/application.js'
import { DATASCHEMA } from '@/shared/constants/schema.js'

const schema = useSchemaStore()
const panelSwitcher = usePanelSwitcherStore()
const maplibre = useMaplibreStore()
const ghfdb = useGHFDBStore()
const draw = useDrawStore()
const { initData, addGhfdbToMap } = useGhfdb()

onMounted(async () => {
  ghfdb.geojson = await initData()
  addGhfdbToMap(
    maplibre.map,
    ghfdb.geojson,
    CIRCLE.styling.defaultColor,
    CIRCLE.styling.defaultRadius
  )
  draw.setDraw(maplibre.map)

  await schema.initSchema(DATASCHEMA.R2024.url)
  console.log(schema.data)
})
</script>

<template>
  <div class="wrapper vstack w-100 vh-100">
    <MapView />
    <CursorLocation />
    <PointAttributeTablePopup v-if="maplibre.controls" />
    <PanelSwitcherButtonGroup />
    <LegendControlPanel v-if="maplibre.controls" />
    <Offcanvase v-if="panelSwitcher.selected">
      <!-- <LayerPanelLayout v-if="panelSwitcher.selected.id == 'layers'" /> -->
      <FilterPanelLayout v-if="panelSwitcher.selected.id == 'filter'" />
      <StatisticsPanelLayout v-if="panelSwitcher.selected.id == 'statistics'" />
      <AnalysisPanelLayout v-if="panelSwitcher.selected.id == 'analysis'" />
    </Offcanvase>
  </div>
</template>

<style></style>
