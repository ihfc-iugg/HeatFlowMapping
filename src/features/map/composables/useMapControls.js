import { createLayerRegistry } from '@/domain/maplibre/layer/layerRegistry.js'

export function useLayerRegistry() {
  function addBaseMapsToRegistry(BASEMAPS, map) {
    const layerRegistry = createLayerRegistry(map)
    for (const [key, value] of Object.entries(BASEMAPS)) {
      layerRegistry.add(value)
    }
  }
  return { addBaseMapsToRegistry }
}
