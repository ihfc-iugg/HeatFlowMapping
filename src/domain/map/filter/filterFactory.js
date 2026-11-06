import { v4 as uuidv4 } from 'uuid'

export function createFilterFactory() {
  const qValues = getNumberValues(app.geojson, 'q')
  const range = getRange(qValues)

  return {
    /**
     *
     * @returns
     */
    createAttributeFilter() {
      const uuid = uuidv4()
      return {
        uuid: uuid,
        property: 'q', // default value
        dataType: 'number', // default value
        values: range, // default value
        expression: null
      }
    },

    /**
     *
     */
    createSpatialFilter(uuid) {
      return {
        uuid: uuid,
        drawId: null,
        feature: null, // default value
        expression: null
      }
    }
  }
}
