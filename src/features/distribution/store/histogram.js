import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useHistrogramStore = defineStore('histogram', () => {
  const selectedProperty = ref('q')
  const dataType = ref('number')
  const data = ref(null)

  /**
   * @description
   * @param {Object} geojson
   * @param {String} property  
   */
  function setData(geojson, property) {
    data.value = geojson.features.map((feature) => feature.properties[property])
  }
  return { selectedProperty, dataType, data, setData }
})
