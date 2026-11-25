import { Map, IControl } from 'maplibre-gl'
import listSVG from '@/shared/assets/icons/list-ul.svg?raw'

/**
 * @implements {IControl}
 */
export class LegendControl {
  _map = null
  _mapContainer = null
  _container = null
  _button = null
  _panel = null
  _isOpen = false
  layer = null
  eventTarget = new EventTarget()

  /**
   * @description
   * @param {Object} options
   */
  constructor(options) {
    this._isOpen = false
    this.layer = options && options.layer ? options.layer : console.log('please provide a layer')
    if (options && options.container) {
      if (options.container instanceof HTMLElement) {
        this._container = options.container
      } else {
        warnOnce("Legend control 'container' must be a DOM element.")
      }
    }
  }

  /**
   * @description
   * @param {Map} map
   * @returns
   */
  onAdd(map) {
    if (!map) throw new Error('no arguments')

    this._map = map

    this._container = this._createContainer()
    this._panel = this._createPanel()
    this._button = this._createButton()

    this._container.appendChild(this._panel)
    this._container.appendChild(this._button)

    return this._container
  }

  /**
   * @description
   */
  onRemove() {
    this._container.parentNode.removeChild(this._container)
    this._map = null
  }

  // /**
  //  * @description
  //  */
  // _setupUI() {
  //   const button = (this._legeButton = document.createElement('button'))
  //   button.type = 'button'
  //   button.className = 'mapboxgl-ctrl-icon'
  //   button.setAttribute('title', 'Open Legend')
  //   button.innerHTML = listSVG
  //   // this._enableFeatureInfo()
  //   // this._setSVGColor(this._enabled ? '#55C2E9' : '#000000')
  //   button.addEventListener('click', () => this._toggleLegend())
  //   this._container.appendChild(button)
  // }

  /**
   * @description
   * @returns {HTMLElement}
   */
  _createContainer() {
    const container = document.createElement('div')
    container.className = 'maplibregl-ctrl maplibregl-ctrl-group legend-ctrl'

    return container
  }

  /**
   * @description
   * @returns {HTMLElement}
   */
  _createButton() {
    const button = (this._button = document.createElement('button'))

    button.type = 'button'
    button.className = 'maplibregl-ctrl-icon'
    button.id = 'legend-control'
    button.setAttribute('title', 'Open Legend')
    button.innerHTML = listSVG
    button.setAttribute('aria-expanded', 'false')
    button.setAttribute('aria-controls', 'legend-control-panel')
    this._setSVGColor(this._isOpen ? '#55C2E9' : '#000000')
    button.addEventListener('click', () => this._toggleLegend())

    return button
  }

  /**
   * @description
   * @returns {HTMLElement}
   */
  _createPanel() {
    const panel = document.createElement('div')
    panel.className = 'card pb-2'
    panel.id = 'legend-control-panel'
    panel.hidden = true

    return panel
  }

  /**
   * @description Find the SVG element inside the button and set its fill color
   * @param {string} color
   */
  _setSVGColor(color) {
    if (!color) throw new Error('no arguments')

    const svg = this._button.querySelector('svg')
    if (svg) {
      svg.querySelectorAll('path').forEach((path) => {
        path.setAttribute('fill', color)
      })
    }
  }

  /**
   * @description
   */
  _toggleLegend(force) {
    this._isOpen = !this._isOpen
    if (this._isOpen) {
      this._openLegend(force)
    } else this._closeLegend(force)
    const event = new CustomEvent('onOpen', {
      detail: { isOpen: this._isOpen } // Pass the new state in the event detail
    })
    this.eventTarget.dispatchEvent(event) // Dispatch the event
  }

  /**
   * @description
   */
  _openLegend(force) {
    this._button.title = 'Close Legend'
    this._setSVGColor('#55C2E9')
    this._togglePanel(force)
  }

  /**
   * @description
   */
  _closeLegend(force) {
    this._button.title = 'Open Legend'
    this._setSVGColor('#000000')
    this._togglePanel(force)
  }

  /**
   * @description
   * @param {*} force
   */
  _togglePanel(force) {
    const open = force ?? this._panel.hidden
    this._panel.hidden = !open
    this._button.setAttribute('aria-expanded', String(open))
  }

  /**
   * @description Use this method to listen to changes in isOpen from a Vue component
   * @param {*} callback
   */
  onOpen(callback) {
    if (!callback) throw new Error('no arguments')

    this.eventTarget.addEventListener('onOpen', (event) => {
      callback(event.detail.isOpen)
    })
  }
}
