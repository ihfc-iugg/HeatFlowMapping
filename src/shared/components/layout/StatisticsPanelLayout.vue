Apply
<script setup>
import { onMounted, watch, ref, nextTick } from 'vue'
import { defineAsyncComponent } from 'vue'
import Accordion from '@/shared/components/ui/Accordion.vue'
import DataDrivenColoring from '@/features/dataDrivenColoring/views/DataDrivenColoring.vue'

const Distribution = defineAsyncComponent(
  () => import('@/features/distribution/components/Distribution.vue')
)

onMounted(() => {
  nextTick(() => {
    requestIdleCallback(() => {
      setData(ghfdb.geojson, selectedProperty.value)
    })
  })
})
</script>

<template>
  <KeepAlive>
    <Accordion accordionId="statistics-accordion">
      <DataDrivenColoring />
      <Distribution />
    </Accordion>
  </KeepAlive>
</template>
