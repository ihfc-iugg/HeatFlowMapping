/**
 * code fits for structure according to constants/geoData.js
 */

export function createLayerRegistry(map) {
  if (!map) throw new Error('no arguments')

  const layers = new Map()

  return {
    add(layer) {
      if (!layer) throw new Error('no arguments')

      if (layers.has(layer.id)) this.remove(layer.id)

      if (layer.sourceType === 'raster') {
        map.addSource(layer.id, {
          type: layer.sourceType,
          tiles: [layer.url],
          attribution: layer.attribution
        })
      } else if (layer.sourceType === 'geojson') {
        map.addSource(layer.id, {
          type: layer.sourceType,
          url: layer.url,
          attribution: layer.attribution
        })
      }

      map.addLayer({
        id: layer.id,
        source: layer.id,
        type: layer.layerType,
        paint: layer.paint,
        layout: layer.layout
      })
      layers.set(layer.id, layer)

      return layers
    },

    get(id) {
      if (!id) throw new Error('no arguments')

      return layers.get(id) ?? null
    },

    has(id) {
      if (!id) throw new Error('no arguments')

      return layers.has(id)
    },

    remove(id) {
      if (!id) throw new Error('no arguments')

      const layer = layers.get(id)
      if (!layer) return
      map.removelayer(layer.id)
      map.removesource(layer.id)
      layers.delete(id)
    },

    removeAll() {
      layers.forEach((l) => {
        map.removelayer(l.id)
        map.removesource(l.id)
      })
      layers.clear()
    },

    entries() {
      return [...layers.entries()]
    }
  }
}
