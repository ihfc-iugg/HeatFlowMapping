import { getGhfdbFromAPI, csv2JSON, json2GeoJSON } from '@/domain/ghfdb/loadGhfdbFromCsv'
import { useIndexDB } from '@/shared/composables/useIndexDB'
import { GHFDB } from '../constants/geoData'
import { DATASCHEMA } from '../constants/schema'

const { getData, saveData } = useIndexDB()

export function useGhfdb() {
  /***
   * @description: Handles the initial data fetching and processing for the GHFDB and the schema file
   */
  async function initData() {
    let geojson

    try {
      let storedData = await getData('ghfdbDatabase', 'ghfdbStore', GHFDB.R2024.id)
      console.log('storedData')
      console.log(storedData)

      if (!storedData) {
        // indexDB.hasGHFDB = false
        const strValues = await getGhfdbFromAPI(GHFDB.R2024.url)
        const json = await csv2JSON(strValues)
        geojson = json2GeoJSON(json.data, DATASCHEMA.R2024.parentProperties)
        saveData('ghfdbDatabase', 'ghfdbStore', {
          id: GHFDB.R2024.id,
          release: GHFDB.R2024.release, // store version of release to query if data in DB is up to date
          data: geojson
        })

        console.log('GeoJSON data saved to IndexedDB')
      } else {
        // indexDB.hasGHFDB = true
        geojson = storedData.data
        console.log(storedData.data)
        console.log('GeoJSON data retrieved from IndexedDB')
      }

      return geojson
    } catch (error) {
      console.error('Error handling GeoJSON data:', error)
    }
  }

  /**
   * @description Adds the GHFDB data to the map as a source and layer.
   * @param {Map} map
   * @param {Object} ghfdb
   * @param {String} circleColor
   * @param {Number} circleRadius
   */
  async function addGhfdbToMap(map, ghfdb, circleColor, circleRadius) {
    console.log(ghfdb)

    map.addSource(GHFDB.R2024.id, {
      type: GHFDB.R2024.sourceType,
      data: ghfdb,
      attribution: GHFDB.R2024.attribution
    })

    map.addLayer({
      id: GHFDB.R2024.id,
      type: GHFDB.R2024.layerType,
      source: GHFDB.R2024.id,
      paint: {
        'circle-color': circleColor,
        // [
        //   'case',
        //   ['boolean', ['feature-state', 'hover'], false],
        //   '#ff0000',
        //   circleColor
        // ],
        'circle-radius': circleRadius,
        'circle-stroke-width': 0.5,
        'circle-stroke-color': '#a1dab4'
      },
      layout: {
        visibility: 'visible'
      }
    })
  }
  return { initData, addGhfdbToMap }
}
