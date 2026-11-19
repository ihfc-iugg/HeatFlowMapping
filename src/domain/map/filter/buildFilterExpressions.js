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

/**
 * @description Combine filter expressions with AND.
 * @param {Array<Array|null|undefined>} expressions
 * @returns {Array|null} a MapLibre expression, or null to clear the filter
 */
export function composeFilterExpression(expressions) {
  const active = expressions.filter(Boolean)

  if (active.length === 0) return null
  if (active.length === 1) return active[0]
  return ['all', ...active]
}
