import { defineStore } from 'pinia'
import { computed, ref, watch, shallowRef, toRaw } from 'vue'
import { v4 as uuidv4 } from 'uuid'
import { useGHFDBStore } from '@/shared/stores/ghfdb'
import { getRange, getNumberValues } from '@/domain/ghfdb/properties'

export const useAttributeFilterStore = defineStore('filter', () => {
  const container = ref({})
  const ghfdb = useGHFDBStore()
  const limit = computed(() => {
    return Object.keys(container).length < 10 ? false : true
  })
  const expressions = computed(() =>
    Object.values(container.value)
      .map((filter) => toRaw(filter.expression))
      .filter((expr) => toRaw(expr) !== null || (Array.isArray(expr) && expr.length > 0))
  )

  /**
   * @description adds a new filter to the filters object.
   * @param {String} filterId
   * @param {String} category - 'attributeFilter' or 'locationFilter'
   */
  function addFilterObject() {
    const uuid = uuidv4()
    const values = getNumberValues(ghfdb.geojson, 'q')
    const filter = {
      property: 'q', // default value
      dataType: 'number', // default value
      values: getRange(values), // default value
      expression: null
    }
    container.value[uuid] = filter
    return uuid
  }

  /**
   * @description removes a filter element from the filters object.
   * @param {String} filterId
   * @param {String} category - 'attributeFilter' or 'locationFilter'
   */
  function removeFilterObject(uuid) {
    delete container.value[uuid]
  }

  /**
   * @description
   * @param {String} uuid
   */
  function resetFilterObject(uuid) {
    container.value[uuid].values = null
    container.value[uuid].expression = null
  }

  return {
    container,
    limit,
    expressions,
    addFilterObject,
    removeFilterObject,
    resetFilterObject
  }
})
