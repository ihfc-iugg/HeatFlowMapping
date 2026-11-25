import colorbrewer from 'colorbrewer'

export function useColorbrewer() {
  /**
   * @description
   * @param {String} colorSchema
   * @param {Number} nrOfClasses
   * @returns {Object}
   */
  function getSchemaColors(colorSchema, nrOfClasses) {
    try {
      return colorbrewer[colorSchema][nrOfClasses]
    } catch (error) {
      console.log(error)
    }
  }
  return { getSchemaColors }
}
