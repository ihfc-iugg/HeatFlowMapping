<script setup>
import AccordionItem from '@/shared/components/AccordionItem.vue'
import Card from '@/shared/components/Card.vue'
import NavBarButtonGroup from './NavBarButtonGroup.vue'
import PolygonDrawToolsButtonGroup from './PolygonDrawToolsButtonGroup.vue'
import InfoCardBody from './InfoCardBody.vue'
import { useSpatialFilterStore } from '../stores/spatialFilter.js'

const spatialfilter = useSpatialFilterStore()
</script>

<template>
  <AccordionItem id="locationFilter" title="Spatial Filter">
    <NavBarButtonGroup />
    <Card
      v-if="spatialfilter.activeTab == 'toolbox'"
      :id="spatialFiltertoolbox"
      :title="'Polygon Draw Toolbox'"
    >
      <PolygonDrawToolsButtonGroup />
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
