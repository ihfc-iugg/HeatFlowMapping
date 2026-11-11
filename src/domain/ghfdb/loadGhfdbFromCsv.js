import axios from 'axios'
import JSZip from 'jszip'
import { featureCollection, point } from '@turf/turf'
import Papa from 'papaparse'

/**
 * @description Fetches the GHFDB data from the API.
 * @param {String} url
 * @returns {Promise<String>} CSV content
 */
export async function getGhfdbFromAPI(url) {
  try {
    const response = await axios.get(url, { responseType: 'blob' })
    const zip = await JSZip.loadAsync(response.data)

    const csvFileName = Object.keys(zip.files).find((fileName) => fileName.endsWith('.csv'))
    if (!csvFileName) {
      throw new Error('No CSV file found in the ZIP archive')
    }

    const csvContent = await zip.files[csvFileName].async('text')

    return csvContent
  } catch (error) {
    console.log('rejected', error)
  }
}

/**
 * @description Converts CSV data to JSON and then to GeoJSON.
 * @param {String} csvStr
 * @returns {Promise<Object>} json
 */
export async function csv2JSON(csvStr) {
  try {
    return Papa.parse(csvStr, { header: true, dynamicTyping: true })
  } catch (error) {
    console.log(error)
  }
}

/**
 * @description Returns the coordinates from a point object.
 * @param {Object} pnt
 * @returns {Array} coordinates
 */
export function getCoordinates(pnt) {
  return [pnt['long_EW'], pnt['lat_NS']]
}

/**
 * @description Converts JSON data to GeoJSON format.
 * @param {Array} data
 * @param {Array} properties2Keep
 * @returns {Object} Object GeoJSON FeatureCollection
 */
export function json2GeoJSON(data, properties2Keep) {
  let features = []
  for (let i = 0; i < data.length; i++) {
    try {
      const coordinates = getCoordinates(data[i])
      const properties = {}
      for (let j = 0; j < properties2Keep.length; j++) {
        let prop = properties2Keep[j]
        properties[prop] = data[i][prop]
      }
      features.push(point(coordinates, properties, { id: data[i]['ID'] }))
    } catch (error) {
      console.log(error)
    }
  }
  return featureCollection(features)
}
