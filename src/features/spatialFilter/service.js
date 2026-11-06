/**
 * @description
 * @param {String} id
 * @param {Array} features
 */
export function removePrevious(id, features, draw) {
  if (!Array.isArray(features)) {
    return
  }
  let idsToRemove = []
  for (const feature of features) {
    if ((feature.id != id) & (feature.geometry.type === 'Polygon')) {
      idsToRemove.push(feature.id)
    }
  }
  draw.removeFeatures(idsToRemove)
}

/**
 * @description
 * @param {String} id
 * @param {Array} features
 */
export function getFeature(id, features) {
  if (!Array.isArray(features)) {
    return
  }
  for (const feature of features) {
    const type = feature.geometry.type
    if (feature.id == id && type == 'Polygon') {
      return feature
    }
  }
}
