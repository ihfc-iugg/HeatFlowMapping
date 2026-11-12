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

import { useSchemaStore } from '@/core/stores/schema.js'
import { useApplicationStore } from '@/core/stores/app.js'
// import { useGHFDBStore } from '@/core/stores/ghfdb.js'
import { useDrawStore } from '@/core/stores/draw.js'
import { useSchema } from '@/shared/composables/useSchema.js'
import { useGhfdb } from '@/shared/composables/useGhfdb.js'
import { useGHFDBStore } from '@/shared/stores/ghfdb.js'

import { CIRCLE } from '@/shared/constants/application.js'
import { SCHEMA } from '@/shared/constants/schema.js'

const schema = useSchemaStore()
const app = useApplicationStore()
const ghfdb = useGHFDBStore()
const draw = useDrawStore()
const { initData, addGhfdbToMap } = useGhfdb()

onMounted(async () => {
  ghfdb.geojson = await initData()
  addGhfdbToMap(app.map, ghfdb.geojson, CIRCLE.styling.defaultColor, CIRCLE.styling.defaultRadius)
  draw.setDraw(app.map)
  // })

  await schema.fetchDataSchema(SCHEMA.R2024.url)
})
</script>

<template>
  <div class="wrapper vstack w-100 vh-100">
    <MapView />
    <CursorLocation />
    <PointAttributeTablePopup />
    <PanelSwitcherButtonGroup />
    <LegendControlPanel />
    <Offcanvase v-if="app.selectedPanel">
      <!-- <LayerPanelLayout v-if="app.selectedPanel.id == 'layers'" /> -->
      <FilterPanelLayout v-if="app.selectedPanel.id == 'filter'" />
      <StatisticsPanelLayout v-if="app.selectedPanel.id == 'statistics'" />
      <AnalysisPanelLayout v-if="app.selectedPanel.id == 'analysis'" />
    </Offcanvase>
  </div>
</template>

<style></style>
