import { defineStore } from 'pinia'
import { ref } from 'vue'

import $RefParser from '@apidevtools/json-schema-ref-parser'

export const useSchemaStore = defineStore('dataSchema', () => {
  const isSchemaLoading = ref(null)
  const data = ref()

  /**
   * @description Fetches the API data schema and sets the dataSchema, dataVersion, selectableProperties and numberProperties.
   * @param {String} url
   */
  async function initSchema(url) {
    isSchemaLoading.value = true

    try {
      await $RefParser.dereference(url).then((apiSchema) => {
        data.value = apiSchema.components.schemas.Measurement

        isSchemaLoading.value = false
      })
    } catch (error) {
      console.log('Error in dereferencing api schema: ' + error)
    }
  }

  return {
    data,
    initSchema
  }
})
