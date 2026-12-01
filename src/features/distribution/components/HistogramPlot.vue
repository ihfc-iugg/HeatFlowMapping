<script setup>
import { onMounted, ref } from 'vue'
import { useHistogram } from '../composables/useHistogram'
import { useSchemaStore } from '@/shared/stores/schema'
import { useHistrogramStore } from '../store/histogram'

const { generatePlotPamareter } = useHistogram()
const histogram = useHistrogramStore()
const domId = ref('histogramPlot')
const schema = useSchemaStore()

/**
 * @description
 */
onMounted(async () => {
  const { newPlot } = await import('plotly.js-dist')
  const [plotData, layout] = generatePlotPamareter(
    histogram.data,
    histogram.selectedProperty,
    histogram.dataType,
    schema.data
  )
  newPlot(domId.value, plotData, layout)
})
</script>

<template>
  <div class="w-100 h-100 d-inline-block" :id="domId"></div>
</template>
