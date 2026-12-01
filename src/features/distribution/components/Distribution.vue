<script setup>
import { onMounted, watch, ref } from 'vue'

import SelectProperty from '@/shared/components/ui/SelectProperty.vue'
import HistogramPlot from './HistogramPlot.vue'
import TableBodyNumericValues from './TableBodyNumericValues.vue'
import TableBodyCountValues from './TableBodyCountValues.vue'

import { useGHFDBStore } from '@/shared/stores/ghfdb.js'
import { useHistrogramStore } from '../store/histogram.js'

const ghfdb = useGHFDBStore()
const histogram = useHistrogramStore()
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
  histogram.selectedProperty = property
  histogram.dataType = dataType
  histogram.setData(ghfdb.geojson, histogram.selectedProperty)
}

/**
 * @description
 */
//TODO: onMounted ändern, weil sonst lange Ladezeit
onMounted(() => {
  histogram.setData(ghfdb.geojson, selectedProperty.value)
})

/**
 * @description
 */
watch(
  () => histogram.selectedProperty,
  () => {
    histogramPlot.value++
  }
)
</script>

<template>
  <SelectProperty @select="handleSelection" />
  <HistogramPlot v-if="histogram.data" :key="histogramPlot" />
  <table class="table">
    <thead>
      <tr>
        <th scope="col">Measure</th>
        <th scope="col">Values</th>
      </tr>
    </thead>
    <TableBodyNumericValues v-if="histogram.data && histogram.dataType === 'number'" />
    <TableBodyCountValues v-if="histogram.data" />
  </table>
</template>
