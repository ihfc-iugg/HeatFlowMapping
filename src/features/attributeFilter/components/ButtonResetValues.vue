<script setup>
import { defineProps } from 'vue'
import { useAttributeFilterStore } from '@/shared/stores/attributeFilter'
import RebootSVG from '@/shared/assets/icons/reboot-bootstrap.svg'

const props = defineProps({
  uuid: { type: String, required: true }
})

const attributeFilter = useAttributeFilterStore()
</script>

<template>
  <div class="pt-0" :id="props.uuid + '-reset'">
    <button
      class="btn rounded-pill btn-outline-success"
      @click="attributeFilter.resetFilterObject(props.uuid)"
    >
      <RebootSVG />
    </button>
  </div>
</template>

<style scoped></style>
