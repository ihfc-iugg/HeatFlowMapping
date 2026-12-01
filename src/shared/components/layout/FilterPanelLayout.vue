<script setup>
import { ref } from 'vue'

import Accordion from '@/shared/components/ui/Accordion.vue'
import AccordionItem from '../ui/AccordionItem.vue'
import AttributeFilter from '@/features/attributeFilter/components/AttributeFilter.vue'
import SpatialFilter from '@/features/spatialFilter/components/SpatialFilter.vue'

const accordionId = ref('filterAccordion')
</script>

<template>
  <Accordion :accordionId="accordionId">
    <AccordionItem title="Attribute Filter" id="attributeFilter" :parendId="accordionId">
      <AttributeFilter />
    </AccordionItem>
    <AccordionItem title="Spatial Filter" id="spatialFilter" :parendId="accordionId">
      <SpatialFilter />
    </AccordionItem>
  </Accordion>
</template>

<style scoped></style>
