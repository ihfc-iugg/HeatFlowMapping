<script setup>
import ButtonAddFilter from './ButtonAddFilter.vue'
import FilterElement from './FilterElement.vue'

import { useAttributeFilterStore } from '@/shared/stores/attributeFilter.js'

const attributeFilter = useAttributeFilterStore()
</script>

<template>
  <FilterElement
    class="mb-1"
    v-for="(value, key) in attributeFilter.container"
    :key="key"
    :uuid="key"
    :filter-obj="value"
  ></FilterElement>
  <ButtonAddFilter />
</template>

<style scoped></style>
