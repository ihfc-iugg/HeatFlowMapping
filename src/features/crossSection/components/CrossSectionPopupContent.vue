<script setup>
import { defineProps, ref, onMounted, onUnmounted } from 'vue'
import { midpoint, destination, center } from '@turf/turf'
import { newPlot } from 'plotly.js-dist'

import Card from '@/shared/components/ui/Card.vue'

import { useMaplibreStore } from '@/shared/stores/maplibre'
import { useCrossSectionStore } from '../stores/crossSection'
import { useCrossSection } from '../composables/useCrossSection.js'
import { calculateZoomDelta } from '../service'
import { generatePopup } from '@/domain/maplibre/popup/popup'

const { generatePlotPamareter } = useCrossSection()

const maplibre = useMaplibreStore()
const crossSection = useCrossSectionStore()
const crossSectionPopup = ref(null)

const props = defineProps({
  hasPopup: { type: Boolean, required: true }
})

onMounted(() => {
  if (!crossSection.lineString) return
  if (crossSectionPopup.value) {
    crossSectionPopup.value = null
  }

  const lineMidPoint = midpoint(crossSection.startPnt, crossSection.endPnt)
  const popupPosition = destination(
    lineMidPoint,
    crossSection.lineOffset,
    crossSection.bearing - 90,
    {
      unit: crossSection.unit
    }
  )
  crossSectionPopup.value = generatePopup(popupPosition.geometry.coordinates, maplibre.map)

  crossSectionPopup.value.on('open', async (event) => {
    const [plotData, offsetTrace, layout] = await generatePlotPamareter(
      crossSection.orderedPntsWithinBBox,
      crossSection.property
    )
    newPlot('crossSectionPlot', [plotData, offsetTrace], layout)

    const clientRect = event.target.getElement().getBoundingClientRect()
    const popupWidth = clientRect.width
    const popupHeight = clientRect.height
    const zoomDelta = calculateZoomDelta(maplibre.map, crossSection.lineString, popupWidth)

    maplibre.map.easeTo({
      bearing: crossSection.bearing - 90,
      duration: 600,
      essential: true
    })

    maplibre.map.easeTo({
      center: center(crossSection.lineString).geometry.coordinates,
      padding: {
        top: 40 + popupHeight,
        bottom: 40
      },
      zoom: maplibre.map.getZoom() + zoomDelta,
      bearing: crossSection.bearing - 90,
      duration: 800,
      essential: true
    })
  })

  crossSectionPopup.value.on('close', (event) => {
    crossSection.toggleHasPopup()
    crossSectionPopup.value = null
    maplibre.map.easeTo({ bearing: 0 })
  })

  crossSectionPopup.value.addTo(maplibre.map)
})

onUnmounted(() => {
  if (crossSectionPopup.value) {
    crossSectionPopup.value.remove()
    crossSectionPopup.value = null
  }
})
</script>

<template>
  <Teleport v-if="crossSectionPopup" to=".maplibregl-popup-content">
    <Card :id="'cross-section-popup-card'" :title="'Cross Section'">
      <div id="crossSectionPlot" style="width: fit-content"></div>
    </Card>
  </Teleport>
</template>
<style></style>
