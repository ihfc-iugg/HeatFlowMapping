import { IControl } from 'maplibre-gl'

export function createControlRegistry(map) {
  if (!map) throw new Error('no arguments')

  const controls = new Map()

  return {
    /**
     * @description
     * @param {String} name
     * @param {IControl} control
     * @param {String} position
     * @returns {IControl}
     */
    add(name, control, position = 'top-right') {
      if (!name || !control) throw new Error('no arguments')

      if (controls.has(name)) this.remove(name)
      map.addControl(control, position)
      controls.set(name, control)
      return control
    },

    /**
     * @description
     * @param {String} name
     * @returns {IControl}
     */
    get(name) {
      if (!name) throw new Error('no arguments')

      return controls.get(name) ?? null
    },

    /**
     * @description
     * @param {String} name
     * @returns {boolean}
     */
    has(name) {
      if (!name) throw new Error('no arguments')

      return controls.has(name)
    },

    /**
     * @description
     * @param {String} name
     * @returns
     */
    remove(name) {
      if (!name) throw new Error('no arguments')

      const control = controls.get(name)
      if (!control) return
      map.removeControl(control)
      controls.delete(name)
    },

    /**
     * @description
     */
    removeAll() {
      controls.forEach((c) => map.removeControl(c))
      controls.clear()
    },

    /**
     * @description
     * @returns {Array}
     */
    entries() {
      return [...controls.entries()]
    }
  }
}
