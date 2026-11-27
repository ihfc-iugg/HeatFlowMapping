<script setup>
import { defineProps, computed, watch } from 'vue'
import { usePanelSwitcherStore } from '@/shared/stores/panelSwitcher'
import { useAttributeFilterStore } from '@/shared/stores/attributeFilter'
import { useSpatialFilterStore } from '@/shared/stores/spatialFilter'

const props = defineProps({
  panel: {
    type: Object,
    required: true
  }
})

const panelSwitcher = usePanelSwitcherStore()
const attributeFilter = useAttributeFilterStore()
const spatialFilter = useSpatialFilterStore()

const activeFilter = computed(() => {
  return Object.keys(attributeFilter.container).length + Object.keys(spatialFilter.container).length
})

watch(activeFilter, (newValue) => {
  console.log('count attribute filter')
  console.log(Object.keys(attributeFilter.container).length)
  console.log('count spatial filter')
  console.log(Object.keys(spatialFilter.container).length)
})
</script>

<template>
  <input
    type="radio"
    class="btn-check"
    name="btn-radio-main-nav-bar"
    :id="panel.id"
    :value="panel"
    v-model="panelSwitcher.selected"
    data-bs-toggle="collapse"
    data-bs-target="#mainSideCard"
    aria-controls="mainSideCard"
  />
  <label class="btn text-light" :for="panel.id">
    <div class="row d-grid justify-content-md-center">
      <component :is="panel.svg" />
    </div>
    <div class="row">
      <span class="">{{ panel.title }}</span>
    </div>
    <span
      v-if="panel.id === 'filter' && activeFilter > 0"
      class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
    >
      {{ activeFilter }}
      <!-- <span class="visually-hidden">unread messages</span> -->
    </span>
  </label>

  <!-- test -->

  <!-- <input
    type="radio"
    class="btn-check"
    name="btn-radio-main-nav-bar"
    :id="panel.id"
    :value="panel"
    v-model="panelSwitcher.selected"
    data-bs-toggle="offcanvas"
    data-bs-target="#offcanvasPanel"
    aria-controls="offcanvasPanel"
  />
  <label class="btn text-light" :for="panel.id">
    <div class="row d-grid justify-content-md-center">
      <component :is="panel.svg" />
    </div>
    <div class="row">
      <span class="">{{ panel.title }}</span>
    </div>
    <span
      v-if="panel.id === 'filter' && activeFilter > 0"
      class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
    >
      {{ activeFilter }}
    </span>
  </label> -->
</template>

<style scoped></style>
