Apply
<script setup>
import { defineAsyncComponent } from 'vue'
import Accordion from '@/shared/components/ui/Accordion.vue'
import DataDrivenColoring from '@/features/dataDrivenColoring/views/DataDrivenColoring.vue'

const Distribution = defineAsyncComponent(
  () => import('@/features/distribution/components/Distribution.vue')
)
</script>

<template>
  <KeepAlive>
    <Accordion accordionId="statistics-accordion">
      <DataDrivenColoring />
      <Distribution />
    </Accordion>
  </KeepAlive>
</template>
