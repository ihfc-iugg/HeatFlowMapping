import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useIndexDBStore = defineStore('', () => {
  const dbName = ref(null)
  const storeName = ref(null)
  const ghfdbId = ref(null)

  return {
    inProcess,
    hasCSV,
    successfulConvertion,
    geojson
  }
})
