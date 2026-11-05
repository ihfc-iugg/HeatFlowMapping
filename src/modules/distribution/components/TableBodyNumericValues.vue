<script setup>
import { ref, defineProps, onMounted } from 'vue'
import Statistics from 'statistics.js'

import {
  calcMin,
  calcMax,
  calcKurtosis,
  calcMean,
  calcMedian,
  calcSkewness,
  calcStd
} from '@/shared/services/ghfdb/properties'

const props = defineProps({
  data: {
    type: Array,
    required: true
  }
})

const stats = ref(null)

/**
 * @description
 */
onMounted(() => {
  const dataTable = ref(props.data.filter((n) => n).map((value) => ({ property: value })))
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
      <td>{{ calcMin(props.data) }}</td>
    </tr>
    <tr>
      <th scope="row">Max</th>
      <td>{{ calcMax(props.data) }}</td>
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
