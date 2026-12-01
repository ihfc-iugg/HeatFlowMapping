<script setup>
import { ref } from 'vue'

import Accordion from '@/shared/components/ui/Accordion.vue'
import AccordionItem from '../ui/AccordionItem.vue'
import TemperatureProfile from '@/features/temperatureProfile/views/TemperatureProfile.vue'
import CrossSection from '@/features/crossSection/views/CrossSection.vue'

const accordionId = ref('analysisAccordion')
</script>

<template>
  <Accordion :accordionId="accordionId">
    <AccordionItem
      id="temperatureProfile"
      title="Bootstrap Subsurface Temperature"
      :parendId="accordionId"
    >
      <TemperatureProfile />
    </AccordionItem>
    <AccordionItem id="crossSection" title="Cross Section" :parendId="accordionId">
      <CrossSection />
    </AccordionItem>
  </Accordion>
</template>

<style scoped></style>
