import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

import {
  extractProperty,
  parseExpression
} from '@/domain/maplibre/styling/paint/parsePaintProperty'
import { getRange, aggregateValues } from '@/domain/ghfdb/properties'
import { useMaplibreStore } from '@/shared/stores/maplibre'
import { useGHFDBStore } from '@/shared/stores/ghfdb'
import { GHFDB } from '@/shared/constants/geoData'

export const useLegendStore = defineStore('legend', () => {
  const maplibre = useMaplibreStore()
  const ghfdb = useGHFDBStore()
  const isOpen = ref(false)
  const paintProperty = computed(() => {
    return maplibre.map.getPaintProperty(GHFDB.R2024.id, 'circle-color')
  })
  const selectedProperty = computed(() => {
    return extractProperty(paintProperty.value)
  })
  const range = computed(() => {
    const values = aggregateValues(ghfdb.geojson, selectedProperty.value)
    return getRange(values)
  })
  const legendClasses = computed(() => {
    if (paintProperty) return parseExpression(paintProperty.value, ghfdb.geojson).classes
  })

  return { isOpen, paintProperty, selectedProperty, range, legendClasses }
})
