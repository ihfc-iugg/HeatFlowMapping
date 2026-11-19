<script setup>
import AccordionItem from '@/shared/components/ui/AccordionItem.vue'
import ButtonAddFilter from './ButtonAddFilter.vue'
import FilterElement from './FilterElement.vue'

import { useAttributeFilterStore } from '@/shared/stores/attributeFilter.js'

const attributeFilter = useAttributeFilterStore()
</script>

<template>
  <AccordionItem title="Attribute Filter" id="attribute-filter">
    <FilterElement
      class="mb-1"
      v-for="(value, key) in attributeFilter.container"
      :key="key"
      :uuid="key"
      :filter-obj="value"
    ></FilterElement>

    <ButtonAddFilter />
  </AccordionItem>
</template>

<style scoped></style>
