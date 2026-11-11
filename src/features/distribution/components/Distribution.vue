<script setup>
import AccordionItem from '@/shared/components/ui/AccordionItem.vue'
import SelectProperty from '@/shared/components/ui/SelectProperty.vue'
import HistogramPlot from './HistogramPlot.vue'
import TableBodyNumericValues from './TableBodyNumericValues.vue'
import TableBodyCountValues from './TableBodyCountValues.vue'

import { useApplicationStore } from '@/core/stores/app'
import { useGHFDBStore } from '@/shared/stores/ghfdb.js'
import { onMounted, watch, ref } from 'vue'

const app = useApplicationStore()
const ghfdb = useGHFDBStore()
const histogramPlot = ref(0)
const selectedProperty = ref('q')
const propertyDataType = ref('number')
const data = ref(null)

/**
 * @description
 * @param {String} property
 * @param {String} dataType
 */
function handleSelection(property, dataType) {
  selectedProperty.value = property
  propertyDataType.value = dataType
  setData(ghfdb.geojson, selectedProperty.value)
}

/**
 * @description
 * @param {Object} geojson
 * @param {String} property  
 */
function setData(geojson, property) {
  data.value = geojson.features.map((feature) => feature.properties[property])
}

/**
 * @description
 */
//TODO: onMounted ändern, weil sonst lange Ladezeit
onMounted(() => {
  setData(ghfdb.geojson, selectedProperty.value)
})

/**
 * @description
 */
watch(
  () => selectedProperty.value,
  () => {
    histogramPlot.value++
  }
)
</script>

<template>
  <AccordionItem title="Distribution" id="distribution-statistics">
    <SelectProperty @select="handleSelection" />
    <HistogramPlot
      v-if="data"
      :key="histogramPlot"
      :data="data"
      :property="selectedProperty"
      :data-type="propertyDataType"
    />
    <table class="table">
      <thead>
        <tr>
          <th scope="col">Measure</th>
          <th scope="col">Values</th>
        </tr>
      </thead>
      <TableBodyNumericValues v-if="data && propertyDataType === 'number'" :data="data" />
      <TableBodyCountValues v-if="data" :data="data" />
    </table>
  </AccordionItem>
</template>
