export function createFilterRegistry(map) {
  if (!map) throw new Error('no arguments')

  const attributefilter = new Map()
  const spatialFilter = new Map()

  return {
    /**
     * @description
     * @param {Object} filter
     * @returns {string}
     */
    addAttributeFilter(filter) {
      attributefilter.set(filter.uuid, filter)
    },

    /**
     * @description
     * @param {*} uuid
     * @returns
     */
    getAttributeFilter(uuid) {
      if (!uuid) throw new Error('no arguments')
      return attributefilter.get(uuid) ?? null
    },

    /**
     * @description
     * @param {*} uuid
     * @returns
     */
    hasAttributeFilter(uuid) {
      if (!uuid) throw new Error('no arguments')
      return attributefilter.has(uuid)
    },

    /**
     * @description
     * @param {*} uuid
     */
    removeAttributeFilter(uuid) {
      if (!uuid) throw new Error('no arguments')
      attributefilter.delete(uuid)
    },

    /**
     * @description
     */
    removeAllAttributeFIlter() {
      attributefilter.forEach((filter) => {})
      attributefilter.clear()
    },

    /**
     * @description
     * @returns
     */
    attributeEntries() {
      return [...attributefilter.entries()]
    },

    /***
     * @description
     */
    addSpatialFilter(filter) {
      spatialFilter.set(filter.uuid, filter)
    },

    /**
     * @description
     * @param {*} uuid
     * @returns
     */
    getSpatialFilter(uuid) {
      if (!uuid) throw new Error('no arguments')
      return spatialFilter.get(uuid)
    },

    resetSpatialFilter(uuid) {
      if (!uuid) throw new Error('no arguments')
      spatialFilter.get
    },

    /**
     * @description
     * @param {*} uuid
     * @returns
     */
    hasSpatialFilter(uuid) {
      if (!uuid) throw new Error('no arguments')
      return spatialFilter.has(uuid)
    },

    /**
     * @description
     * @param {*} uuid
     */
    removeSpatialFilter(uuid) {
      if (!uuid) throw new Error('no arguments')
      spatialFilter.delete(uuid)
    },

    /**
     * @description
     */
    removeAllSpatialFIlter() {
      spatialFilter.forEach((filter) => {})
      spatialFilter.clear()
    },

    /**
     * @description
     * @returns
     */
    spatialEntries() {
      return [...spatialFilter.entries()]
    },

    /**
     * @description
     * @returns
     */
    allEntries() {
      return [...spatialFilter.entries(), ...attributefilter.entries()]
    }
  }
}

/**
 * @description adds a new filter to the filters object.
 * @param {String} filterId
 * @param {String} category - 'attributeFilter' or 'locationFilter'
 */
function addFilterObject() {
  const uuid = uuidv4()
  const values = getNumberValues(app.geojson, 'q')
  app.attributeFilter[uuid] = {
    property: 'q', // default value
    dataType: 'number', // default value
    values: getRange(values), // default value
    expression: null
  }
  return uuid
}

/**
 * @description removes a filter element from the filters object.
 * @param {String} filterId
 * @param {String} category - 'attributeFilter' or 'locationFilter'
 */
function removeFilterObject(uuid) {
  delete app.attributeFilter[uuid]
}

/**
 * @description
 * @param {String} uuid
 */
function resetFilterObject(uuid) {
  app.attributeFilter[uuid].values = null
  app.attributeFilter[uuid].expression = null
}
