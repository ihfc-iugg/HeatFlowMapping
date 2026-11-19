<script setup>
import { useAttributeFilterStore } from '@/shared/stores/attributeFilter'

const attributeFilter = useAttributeFilterStore()
</script>

<template>
  <label for="add-filter-btn" v-if="attributeFilter.limit"
    >You reached the max number of filters</label
  >
  <div class="d-grid justify-content-md-center" v-if="!attributeFilter.limit">
    <button
      type="button"
      class="btn rounded-pill btn-outline-success"
      @click="attributeFilter.addFilterObject()"
    >
      <small>+ Add Filter</small>
    </button>
  </div>
</template>
<style scoped></style>
