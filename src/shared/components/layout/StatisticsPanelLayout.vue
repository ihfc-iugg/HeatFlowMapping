Apply
<script setup>
import { defineAsyncComponent, ref } from 'vue'
import Accordion from '@/shared/components/ui/Accordion.vue'
import AccordionItem from '../ui/AccordionItem.vue'
import DataDrivenColoring from '@/features/dataDrivenColoring/views/DataDrivenColoring.vue'

const accordionId = ref('statisticsAccordion')

const Distribution = defineAsyncComponent(
  () => import('@/features/distribution/components/Distribution.vue')
)
</script>

<template>
  <KeepAlive>
    <Accordion :accordionId="accordionId">
      <AccordionItem title="Spatial Distribution" id="dataDrivenColoring" :parendId="accordionId">
        <DataDrivenColoring />
      </AccordionItem>
      <AccordionItem title="Distribution" id="distribution-statistics" :parendId="accordionId">
        <Distribution />
      </AccordionItem>
    </Accordion>
  </KeepAlive>
</template>
