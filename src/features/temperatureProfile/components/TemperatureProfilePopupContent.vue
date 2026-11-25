<script setup>
import { defineProps, onMounted, onUnmounted, ref, watch } from 'vue'
import { newPlot } from 'plotly.js-dist'
import Card from '@/shared/components/ui/Card.vue'
import AddLayerBtn from './AddLayerBtn.vue'
import RemoveLastLayerBtn from './RemoveLastLayerBtn.vue'
import { useMaplibreStore } from '@/shared/stores/maplibre.js'
import { useTemperatureProfileStore } from '../stores/temperatureProfile.js'
import { useTemperatureProfile } from '../composables/useTemperatureProfile.js'
import { generatePopup } from '@/domain/maplibre/popup/popup.js'
import { BOOTSTRAPING } from '@/shared/constants/temperatureProfile.js'

const { generatePlotPamareter } = useTemperatureProfile()

const maplibre = useMaplibreStore()
const tempProfile = useTemperatureProfileStore()
const tempProfilePopup = ref(null)

const props = defineProps({
  hasPopup: { type: Boolean, required: true }
})

/**
 * @description
 */
onMounted(() => {
  if (!tempProfile.geoPoint) return
  if (tempProfilePopup.value) {
    tempProfilePopup.value = null
  }
  const coordinates = tempProfile.geoPoint.geometry.coordinates
  tempProfilePopup.value = generatePopup(coordinates, maplibre.map)

  tempProfilePopup.value.on('open', async (event) => {
    const [plotData, temperatureUncertainty, layout] = await generatePlotPamareter(
      tempProfile.layers,
      BOOTSTRAPING.defaults.t0,
      5
    )
    newPlot('tempPlot', [plotData, temperatureUncertainty], layout)
  })

  tempProfilePopup.value.on('close', (event) => {
    tempProfile.toggleHasPopup()
    tempProfilePopup.value = null
  })

  tempProfilePopup.value.addTo(maplibre.map)
})

/**
 * @description
 */
onUnmounted(() => {
  if (tempProfilePopup.value) {
    tempProfilePopup.value.remove()
    tempProfilePopup.value = null
  }
})
</script>

<template>
  <Teleport v-if="tempProfilePopup" to=".maplibregl-popup-content">
    <Card :id="'temp-profile-card'" :title="'Temperature Profile'">
      <div id="tempPlot" style="width: fit-content"></div>
      <div v-if="tempProfile.parameterSource === 'customParameter'" class="container text-center">
        <div class="row justify-content-md-center">
          <div class="col">
            <AddLayerBtn />
          </div>
          <div class="col">
            <RemoveLastLayerBtn />
          </div>
        </div>
      </div>
    </Card>
  </Teleport>
</template>
<style></style>
