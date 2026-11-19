import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useMaplibreStore = defineStore('map', () => {
  const map = ref(null)
  const controls = ref(null)

  /**
   * @description
   */
  function removeMap() {
    if (map.value) {
      map.value.remove()
      map.value = null
    }
  }

  return { map, controls, removeMap }
})
