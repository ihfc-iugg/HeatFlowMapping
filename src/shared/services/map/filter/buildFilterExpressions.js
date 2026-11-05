/**
 * @description Generates filter expression for properties of type number
 * @param {String} property
 * @param {Object} values
 * @returns {Array}
 */
export function buildFilterExpression(property, values) {
  const minValue = values.min
  const maxValue = values.max

  let filterExpression = [
    'all',
    ['>=', ['get', property], minValue],
    ['<=', ['get', property], maxValue]
  ]

  return filterExpression
}
