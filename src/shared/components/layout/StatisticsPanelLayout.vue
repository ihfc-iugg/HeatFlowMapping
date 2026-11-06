<script setup>
import Accordion from '@/shared/components/ui/Accordion.vue'
import Distribution from '@/features/distribution/components/Distribution.vue'
import DataDrivenColoring from '@/features/dataDrivenColoring/views/DataDrivenColoring.vue'
import { KeepAlive } from 'vue'
</script>

<template>
  <KeepAlive>
    <Accordion accordionId="statistics-accordion">
      <DataDrivenColoring />
      <Distribution />
    </Accordion>
  </KeepAlive>
</template>

<style scoped></style>
