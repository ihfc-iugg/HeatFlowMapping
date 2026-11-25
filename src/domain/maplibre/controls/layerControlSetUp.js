import 'maplibre-gl/dist/maplibre-gl.css'
import { GHFDB } from '@/shared/constants/geoData'
import { BASEMAPS, CRUST1 } from '@/shared/constants/geoData'

// Keep native IDs as the adapter IDs: the control retains native symbols,
// pattern previews, style editors, bounds and layer reordering.
/**
 * @returns {CustomLayerAdapter}
 */
export function createWHFDBAdapter(map) {
  /**
   * @type {Array<LayerGroupState>} groups
   */
  const groups = [
    { id: 'ghfdb', name: 'Global Heat Flow Database', visible: true, opacity: 1, collapsed: false },
    { id: 'basemaps', name: 'Basemaps', visible: true, opacity: 1, collapsed: false },
    { id: 'crust1', name: 'CRUST1', visible: true, opacity: 1, collapsed: false }
  ]

  /**
   * @type {Record<string, LayerState & { groupId?: string; opacityProperties: OpacityProperty[] }>}
   */
  const layers = {
    R2024: {
      name: GHFDB.R2024.name,
      visible: true,
      opacity: 1,
      groupId: 'ghfdb',
      opacityProperties: ['circle-opacity', 'circle-stroke-opacity']
    },
    // Basemaps
    OSM: {
      name: BASEMAPS.OSM.title,
      visible: true,
      opacity: 1,
      groupId: 'basemaps',
      opacityProperties: ['raster-opacity']
    },
    BLUEMARBEL: {
      name: BASEMAPS.BLUEMARBEL.title,
      visible: false,
      opacity: 0.5,
      groupId: 'basemaps',
      opacityProperties: ['raster-opacity']
    },
    OTM: {
      name: BASEMAPS.OTM.title,
      visible: false,
      opacity: 1,
      groupId: 'basemaps',
      opacityProperties: ['raster-opacity']
    },
    ESRI_IMAGERY: {
      name: BASEMAPS.ESRI_IMAGERY.title,
      visible: false,
      opacity: 0.8,
      groupId: 'basemaps',
      opacityProperties: ['raster-opacity']
    },
    ESRI_OCEAN: {
      name: BASEMAPS.ESRI_OCEAN.title,
      visible: false,
      opacity: 0.3,
      groupId: 'basemaps',
      opacityProperties: ['raster-opacity']
    },
    ESRI_PHYSICAL: {
      name: BASEMAPS.ESRI_PHYSICAL.title,
      visible: false,
      opacity: 0.3,
      groupId: 'basemaps',
      opacityProperties: ['raster-opacity']
    },
    WORLD_LIGHT_GRAY: {
      name: BASEMAPS.WORLD_LIGHT_GRAY.title,
      visible: false,
      opacity: 0.3,
      groupId: 'basemaps',
      opacityProperties: ['raster-opacity']
    },
    BATHYMETRY: {
      name: BASEMAPS.BATHYMETRY.title,
      visible: false,
      opacity: 0.3,
      groupId: 'basemaps',
      opacityProperties: ['raster-opacity']
    },
    ICE: {
      name: CRUST1.ICE.title,
      visible: false,
      opacity: 0.3,
      groupId: 'crust1',
      opacityProperties: ['raster-opacity']
    },
    WATER: {
      name: CRUST1.WATER.title,
      visible: false,
      opacity: 0.3,
      groupId: 'crust1',
      opacityProperties: ['raster-opacity']
    },
    UPPER_CRUST: {
      name: CRUST1.UPPER_CRUST.title,
      visible: false,
      opacity: 0.3,
      groupId: 'crust1',
      opacityProperties: ['raster-opacity']
    },
    MIDDLE_CRUST: {
      name: CRUST1.MIDDLE_CRUST.title,
      visible: false,
      opacity: 0.3,
      groupId: 'crust1',
      opacityProperties: ['raster-opacity']
    },
    LOWER_CRUST: {
      name: CRUST1.LOWER_CRUST.title,
      visible: false,
      opacity: 0.3,
      groupId: 'crust1',
      opacityProperties: ['raster-opacity']
    }
  }

  /**
   * @description
   * @param {string} layerId
   * @returns {void}
   */
  function applyLayer(layerId) {
    const layer = layers[layerId]
    // Removed native layers must not be resurrected by a folder change.
    if (!map.getLayer(layerId)) return
    let visible = layer.visible
    let opacity = layer.opacity
    let group = groups.find((group) => group.id === layer.groupId)
    while (group) {
      visible = visible && group.visible
      opacity *= group.opacity
      group = groups.find((parent) => parent.id === group.parentId)
    }
    map.setLayoutProperty(layerId, 'visibility', visible ? 'visible' : 'none')
    for (const property of layer.opacityProperties) {
      map.setPaintProperty(layerId, property, opacity)
    }
  }

  /**
   * @description
   * @param {string} groupId
   * @returns {void}
   */
  function applyGroup(groupId) {
    for (const layerId of Object.keys(layers)) {
      let group = groups.find((group) => group.id === layers[layerId].groupId)
      while (group) {
        if (group.id === groupId) {
          applyLayer(layerId)
          break
        }
        group = groups.find((parent) => parent.id === group.parentId)
      }
    }
  }

  return {
    type: 'full-demo',
    getLayerIds: () => Object.keys(layers).filter((id) => !!map.getLayer(id)),
    getLayerState: (id) => (layers[id] ? { ...layers[id] } : null),
    getName: (id) => layers[id].name,
    setVisibility: (id, visible) => {
      layers[id].visible = visible
      applyLayer(id)
    },
    setOpacity: (id, opacity) => {
      layers[id].opacity = opacity
      applyLayer(id)
    },
    getGroups: () => groups.map((group) => ({ ...group })),
    getLayerGroupId: (id) => layers[id]?.groupId,
    setGroupVisibility: (id, visible) => {
      groups.find((group) => group.id === id).visible = visible
      applyGroup(id)
    },
    setGroupOpacity: (id, opacity) => {
      groups.find((group) => group.id === id).opacity = opacity
      applyGroup(id)
    },
    setGroupCollapsed: (id, collapsed) => {
      groups.find((group) => group.id === id).collapsed = collapsed
    }
  }
}
