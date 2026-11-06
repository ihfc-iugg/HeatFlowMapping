<script setup>
import Accordion from '@/shared/components/ui/Accordion.vue'
import AttributeFilter from '@/features/attributeFilter/components/AttributeFilter.vue'
import SpatialFilter from '@/features/spatialFilter/components/SpatialFilter.vue'
</script>

<template>
  <Accordion accordionId="attribute-filter-accordion">
    <AttributeFilter />
    <SpatialFilter />
  </Accordion>
</template>

<style scoped></style>
