import { ref, shallowRef } from 'vue'
import { defineStore } from 'pinia'

export const useGHFDBStore = defineStore('global heat flow database', () => {
  const inProcess = ref(true)
  const hasCSV = ref(false)
  const successfulConvertion = ref(false)
  const geojson = shallowRef(null)

  return {
    inProcess,
    hasCSV,
    successfulConvertion,
    geojson
  }
})
