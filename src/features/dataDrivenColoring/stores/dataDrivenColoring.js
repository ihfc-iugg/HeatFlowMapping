// 3. party
import { defineStore } from 'pinia'
import { computed, ref, toRefs } from 'vue'
import colorbrewer from 'colorbrewer'

// stores composables
import { useColorbrewer } from '../composables/useColorbrewer'
import { aggregateValues } from '@/domain/ghfdb/properties'
import { getRange } from '@/domain/ghfdb/properties'
import { useGHFDBStore } from '@/shared/stores/ghfdb'

// constants
import { CLASSIFIER } from '@/shared/constants/classificationMethods'
import { NATUREOFDATA } from '@/shared/constants/colorBrewer'
import { useGhfdb } from '@/shared/composables/useGhfdb'

export const useDataDrivenColoringStore = defineStore('Data driven coloring', () => {
  const { getSchemaColors } = useColorbrewer()
  const ghfdb = useGHFDBStore()

  const property = ref('q')
  const dataType = ref('number')
  const nrOfClasses = ref(3)
  const selectedMethod = ref(CLASSIFIER.quantil)
  const selectedNatureOfData = ref(NATUREOFDATA[0].id)
  const selectedColorSchema = ref(colorbrewer.schemeGroups[selectedNatureOfData.value][0])
  const colors = computed(() => getSchemaColors(selectedColorSchema.value, nrOfClasses.value))
  const values = computed(() => {
    if (dataType.value === 'number')
      return aggregateValues(ghfdb.geojson, property.value).filter(Boolean)
    else return null
  })
  const range = computed(() => {
    if (values.value) return getRange(values.value)
  })

  /**
   * @description
   * @param {String} schema
   */
  function setColorSchema(schema) {
    if (schema) {
      selectedColorSchema.value = schema
    }
  }

  return {
    property,
    dataType,
    nrOfClasses,
    selectedMethod,
    selectedNatureOfData,
    selectedColorSchema,
    colors,
    values,
    range,
    setColorSchema
  }
})
