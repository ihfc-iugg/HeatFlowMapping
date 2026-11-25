import { Popup } from 'maplibre-gl'

/**
 * @description
 * @param {Array} coordinates
 * @returns {Popup}
 */
export function generatePopup(coordinates) {
  if (!coordinates) throw new Error('no arguments')

  return new Popup({
    closeOnClick: true,
    closeButton: true,
    focusAfterOpen: true,
    maxWidth: 'none',
    anchor: 'bottom'
  })
    .setLngLat(coordinates)
    .setHTML('')
}
