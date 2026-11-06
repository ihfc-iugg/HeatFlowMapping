<script setup>
import AccordionItem from '@/shared/components/ui/AccordionItem.vue'
import Card from '@/shared/components/ui/Card.vue'
import NavBarButtonGroup from './NavBarButtonGroup.vue'
import PolygonDrawToolsButtonGroup from './PolygonDrawToolsButtonGroup.vue'
import InfoCardBody from './InfoCardBody.vue'
import { useSpatialFilterStore } from '../stores/spatialFilter.js'
import { useApplicationStore } from '@/core/stores/app.js'

const spatialfilter = useSpatialFilterStore()
const app = useApplicationStore()
</script>

<template>
  <AccordionItem id="locationFilter" title="Spatial Filter">
    <NavBarButtonGroup />
    <Card
      v-if="spatialfilter.activeTab == 'toolbox'"
      :id="spatialFiltertoolbox"
      :title="'Polygon Draw Toolbox'"
    >
      <PolygonDrawToolsButtonGroup v-if="app.map && app.draw" />
    </Card>
    <Card
      v-if="spatialfilter.activeTab == 'info'"
      :id="spatialFilterInfotoolbox"
      :title="'About Spatial Filter'"
    >
      <InfoCardBody />
    </Card>
  </AccordionItem>
</template>
