<script setup>
import { defineProps, watch } from 'vue'
import VueMultiselect from 'vue-multiselect/src/Multiselect.vue'
import { useAttributeFilterStore } from '../stores/attributeFilter'
import { buildInFilterExpression } from '@/shared/services/map/filter/buildFilterExpressions'

const filter = useAttributeFilterStore()

const props = defineProps({
  uuid: { type: String, required: true },
  filterObj: { type: Object, required: true },
  options: { type: Array, required: true }
})

watch(
  () => props.filterObj.values,
  () => {
    const values = props.filterObj.values
    const property = props.filterObj.property
    if (!values) {
      return
    }

    if (values.length) {
      props.filterObj.expression = buildInFilterExpression(property, values)
    } else {
      filter.resetFilterObject(props.uuid)
    }
  }
)
</script>

<template>
  <VueMultiselect
    v-model="props.filterObj.values"
    :options="props.options"
    :modelValue="props.filterObj.values"
    :multiple="true"
    placeholder="Select value(s)"
  >
  </VueMultiselect>
</template>

<style scoped></style>
