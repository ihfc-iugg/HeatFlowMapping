import { createLayerRegistry } from '@/domain/maplibre/layer/layerRegistry.js'

export function useLayerRegistry(map) {
  const layerRegistry = createLayerRegistry(map)

  function addBaseMapsToRegistry(BASEMAPS) {
    for (const [key, value] of Object.entries(BASEMAPS)) {
      layerRegistry.add(value)
    }
  }

  function addCrust1ToRegistry(CRUST1) {
    for (const [key, value] of Object.entries(CRUST1)) {
      layerRegistry.add(value)
    }
  }
  return { addBaseMapsToRegistry, addCrust1ToRegistry }
}
