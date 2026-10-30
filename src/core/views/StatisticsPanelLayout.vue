<script setup>
import Accordion from '@/shared/components/Accordion.vue'
import AccordionItem from '@/shared/components/AccordionItem.vue'
import Distribution from '@/modules/distribution/components/Distribution.vue'
import DataDrivenColoring from '@/modules/dataDrivenColoring/views/DataDrivenColoring.vue'
import { KeepAlive } from 'vue'
</script>

<template>
  <KeepAlive>
    <Accordion accordionId="statistics-accordion">
      <!-- <AccordionItem title="Spatial Distribution" id="spatial-distribution-statistics"> -->
      <DataDrivenColoring />
      <!-- </AccordionItem> -->
      <AccordionItem title="Distribution" id="distribution-statistics">
        <Distribution />
      </AccordionItem>
    </Accordion>
  </KeepAlive>
</template>

<style scoped></style>
