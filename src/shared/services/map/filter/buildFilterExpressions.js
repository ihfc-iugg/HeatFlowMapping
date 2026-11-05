/**
 * @description Generates filter expression for properties of type number
 * @param {String} property
 * @param {Object} values
 * @returns {Array}
 */
export function buildRangeFilterExpression(property, values) {
  const minValue = values.min
  const maxValue = values.max

  let filterExpression = [
    'all',
    ['>=', ['get', property], minValue],
    ['<=', ['get', property], maxValue]
  ]

  return filterExpression
}

/**
 * @description Generates filter expression for properties of type string with enum
 * @param {String} property
 * @param {Array} values
 * @returns {Array}
 */
export function buildInFilterExpression(property, values) {
  let filterExpression = ['any']

  values.forEach((value) => {
    filterExpression.push(['in', ['get', property], value])
  })

  return filterExpression
}

/**
 * @description Writes the location filter expression based on the provided GeoJSON object.
 * @param {Object} feature
 */
export function buildWithinFilterExpression(feature) {
  let expression = []

  expression.push('within')
  expression.push(feature)

  return expression
}
