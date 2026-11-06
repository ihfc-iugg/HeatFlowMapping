import { defineStore } from 'pinia'
import { ref } from 'vue'
import schemaURL from '@/shared/assets/data/Heatflow_worldAPI_Hardcoded.yaml'

import $RefParser from '@apidevtools/json-schema-ref-parser'

export const useSchemaStore = defineStore('dataSchema', () => {
  const isSchemaLoading = ref(null)
  const version = ref(null)
  const data = ref(fetchDataSchema(schemaURL))

  /**
   * @description Fetches the API data schema and sets the dataSchema, dataVersion, selectableProperties and numberProperties.
   * @param {String} url
   */
  async function fetchDataSchema(url) {
    isSchemaLoading.value = true
    // console.log('API Data Schema')

    try {
      await $RefParser.dereference(url).then((apiSchema) => {
        data.value = apiSchema.components.schemas.Measurement
        version.value = 'ghfdb' + apiSchema.info.version //TODO: has to be adjusted with some real key describing the versioning
        // console.log(apiSchema.components.schemas.Measurement)
        // _setSelectableProperties(dataSchema.value)
        // _setNumericProperties(dataSchema.value.properties)
        isSchemaLoading.value = false
        // return apiSchema.components.schemas.Measurement
      })
    } catch (error) {
      console.log('Error in dereferencing api schema: ' + error)
    }
  }

  return {
    data,
    version,
    // selectableProperties,
    // numberProperties,
    // isSchemaLoading,
    // _createVueMultiselectOption,
    // _isPropertySelectable,
    // _setSelectableProperties,
    // _setNumericProperties,
    fetchDataSchema
  }
})
