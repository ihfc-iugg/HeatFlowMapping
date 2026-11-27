import { defineStore } from 'pinia'
import { ref, computed, toRaw } from 'vue'
import { v4 as uuidv4 } from 'uuid'

export const useSpatialFilterStore = defineStore('Spatial filter', () => {
  const container = ref({})
  const activeTab = ref('toolbox') // defualt value
  const uuid = ref(uuidv4()) //  id is set to fix, so only one spatial filter element exists

  const expressions = computed(() =>
    Object.values(container.value)
      .map((filter) => toRaw(filter.expression))
      .filter((expr) => toRaw(expr) !== null)
  )

  /**
   * @description
   */
  function addFilterObject() {
    if (container.value[uuid.value]) {
      return
    }
    const filter = {
      drawId: null,
      feature: null, // default value
      expression: null
    }
    container.value[uuid.value] = filter
  }

  /**
   * @description
   * @param {String} uuid
   * @param {Object} feature
   * @param {String} expression
   */
  function setFilter(uuid, feature, expression) {
    container.value[uuid].feature = feature
    container.value[uuid].expression = expression
  }

  /**
   * @description
   * @returns
   */
  function resetFilterObject() {
    container.value[uuid.value].drawId = null
    container.value[uuid.value].feature = null
    container.value[uuid.value].expression = null
  }

  /**
   * @description
   */
  function removeFilter() {
    delete container.value[uuid.value]
    console.log(container.value)
  }

  /**
   * @description
   * @param {*} id
   * @returns
   */
  function setDrawID(id) {
    if (container.value[uuid]) {
      return console.log('no spatial filter set')
    }
    container.value[uuid.value].drawId = id
  }

  return {
    container,
    activeTab,
    uuid,
    expressions,
    addFilterObject,
    setFilter,
    resetFilterObject,
    removeFilter,
    setDrawID
  }
})
