import { defineStore } from 'pinia'
import { computed } from 'vue'
import { v4 as uuidv4 } from 'uuid'
import { useApplicationStore } from '@/core/stores/app'
import { useGHFDBStore } from '@/shared/stores/ghfdb'
import { getRange, getNumberValues } from '@/domain/ghfdb/properties'

export const useAttributeFilterStore = defineStore('filter', () => {
  const app = useApplicationStore()
  const ghfdb = useGHFDBStore()
  const limit = computed(() => {
    return Object.keys(app.attributeFilter).length < 10 ? false : true
  })

  /**
   * @description adds a new filter to the filters object.
   * @param {String} filterId
   * @param {String} category - 'attributeFilter' or 'locationFilter'
   */
  function addFilterObject() {
    const uuid = uuidv4()
    const values = getNumberValues(ghfdb.geojson, 'q')
    app.attributeFilter[uuid] = {
      property: 'q', // default value
      dataType: 'number', // default value
      values: getRange(values), // default value
      expression: null
    }
    return uuid
  }

  /**
   * @description removes a filter element from the filters object.
   * @param {String} filterId
   * @param {String} category - 'attributeFilter' or 'locationFilter'
   */
  function removeFilterObject(uuid) {
    delete app.attributeFilter[uuid]
  }

  /**
   * @description
   * @param {String} uuid
   */
  function resetFilterObject(uuid) {
    app.attributeFilter[uuid].values = null
    app.attributeFilter[uuid].expression = null
  }

  return {
    limit,
    addFilterObject,
    removeFilterObject,
    resetFilterObject
  }
})
