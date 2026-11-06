<script setup>
import Accordion from '@/shared/components/ui/Accordion.vue'
import TemperatureProfile from '@/features/temperatureProfile/views/TemperatureProfile.vue'
import CrossSection from '@/features/crossSection/views/CrossSection.vue'
</script>

<template>
  <Accordion accordionId="analysis-accordion">
    <TemperatureProfile />
    <CrossSection />
  </Accordion>
</template>

<style scoped></style>
