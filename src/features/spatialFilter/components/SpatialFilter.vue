<script setup>
import AccordionItem from '@/shared/components/ui/AccordionItem.vue'
import Card from '@/shared/components/ui/Card.vue'
import NavBarButtonGroup from './NavBarButtonGroup.vue'
import PolygonDrawToolsButtonGroup from './PolygonDrawToolsButtonGroup.vue'
import InfoCardBody from './InfoCardBody.vue'
import { useSpatialFilterStore } from '@/shared/stores/spatialFilter.js'
import { useMaplibreStore } from '@/shared/stores/maplibre.js'
import { useDrawStore } from '@/shared/stores/draw.js'

const spatialfilter = useSpatialFilterStore()
const maplibre = useMaplibreStore()
const draw = useDrawStore()
</script>

<template>
  <AccordionItem id="locationFilter" title="Spatial Filter">
    <NavBarButtonGroup />
    <Card
      v-if="spatialfilter.activeTab == 'toolbox'"
      :id="spatialFiltertoolbox"
      :title="'Polygon Draw Toolbox'"
    >
      <PolygonDrawToolsButtonGroup v-if="maplibre.map && draw.tools" />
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
