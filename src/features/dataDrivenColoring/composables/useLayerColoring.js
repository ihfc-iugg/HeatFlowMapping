import { buildPaintProperty } from '@/domain/map/styling/buildPaintProerty'
import { GHFDB } from '@/shared/constants/geoData'
import { useDataDrivenColoringStore } from '../stores/dataDrivenColoring'
import { useSchemaStore } from '@/shared/stores/schema'
import { Map } from 'maplibre-gl'

/**
 * @description
 * @returns
 */
export function useLayerColoring() {
  const dataDriven = useDataDrivenColoringStore()
  const schema = useSchemaStore()

  /**
   * @description
   * @param {Map} map
   * @returns {Array} paint property
   */
  function applyColoringLogic(map) {
    const config = {
      dataType: dataDriven.dataType,
      property: dataDriven.property,
      nrOfClasses: dataDriven.nrOfClasses,
      method: dataDriven.selectedMethod.name,
      colors: dataDriven.colors,
      dataSchema: schema.data
    }

    if (dataDriven.dataType === 'number') {
      config['values'] = dataDriven.values
      config['min'] = dataDriven.range.min
      config['max'] = dataDriven.range.max
    }

    const paintProperty = buildPaintProperty(config)

    if (!paintProperty) {
      console.warn('No paint property built for dataType:', styling.dataType)
      return null
    }

    map.setPaintProperty(GHFDB.R2024.id, 'circle-color', paintProperty)
    // paintPropertyObserver.notify(paintProperty)

    return paintProperty
  }

  return { applyColoringLogic }
}
