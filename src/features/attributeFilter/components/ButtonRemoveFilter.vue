<script setup>
import { defineProps } from 'vue'
import { useAttributeFilterStore } from '@/shared/stores/attributeFilter'
import TrashSVG from '@/shared/assets/icons/trash-bootstrap.svg'

const props = defineProps({
  uuid: { type: String, required: true }
})

const attributeFilter = useAttributeFilterStore()
</script>

<template>
  <div class="pt-0" :id="props.id + '-remove'">
    <button
      class="btn rounded-pill btn-outline-success"
      @click="attributeFilter.removeFilterObject(props.uuid)"
    >
      <TrashSVG />
    </button>
  </div>
</template>

<style scoped></style>
