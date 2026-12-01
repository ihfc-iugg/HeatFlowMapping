<script setup>
import { ref, onMounted } from 'vue'
import Statistics from 'statistics.js'
import { useHistrogramStore } from '../store/histogram'

import {
  calcMin,
  calcMax,
  calcKurtosis,
  calcMean,
  calcMedian,
  calcSkewness,
  calcStd
} from '@/domain/ghfdb/properties'

const histogram = useHistrogramStore()
const stats = ref(null)

/**
 * @description
 */
onMounted(() => {
  const dataTable = ref(histogram.data.filter((n) => n).map((value) => ({ property: value })))
  const columns = ref({
    property: { scale: 'metric' }
  })
  stats.value = new Statistics(dataTable.value, columns.value)
})
</script>

<template>
  <tbody>
    <tr>
      <th scope="row">Min</th>
      <td>{{ calcMin(histogram.data) }}</td>
    </tr>
    <tr>
      <th scope="row">Max</th>
      <td>{{ calcMax(histogram.data) }}</td>
    </tr>
    <tr v-if="stats">
      <th scope="row">Mean</th>
      <td>{{ calcMean(stats) }}</td>
    </tr>
    <tr v-if="stats">
      <th scope="row">Median</th>
      <td>{{ calcMedian(stats) }}</td>
    </tr>
    <tr v-if="stats">
      <th scope="row">Std</th>
      <td>{{ calcStd(stats) }}</td>
    </tr>
    <tr v-if="stats">
      <th scope="row">Skewness</th>
      <td>{{ calcSkewness(stats) }}</td>
    </tr>
    <tr v-if="stats">
      <th scope="row">Kurtosis</th>
      <td>{{ calcKurtosis(stats) }}</td>
    </tr>
  </tbody>
</template>
