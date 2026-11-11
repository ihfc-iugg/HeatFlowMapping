/**
 * @description Reusable composable to calculate subsurface temperature in relation to depth intervals with bootstrapping method.
 */
export function useBootstrapping() {
  /**
   * @description calculates the temperature within a certain depth
   * @param {number} t0 ground surface temperature
   * @param {number} qTop
   * @param {number} dZi thickness of layer
   * @param {number} k thermal conductivity
   * @param {number} a heat production
   * @returns {number} temperature
   */
  function calcTemperature(qTop, dZi, k, a) {
    return (qTop * dZi) / k - ((a / 1000000) * (dZi * dZi)) / (2 * k)
  }

  /**
   * @description
   * @param {Number} qTop
   * @param {Number} a
   * @param {Number} dZ
   * @returns {Number}
   */
  function calcHeatFlowBottom(qTop, a, dZ) {
    return qTop + (a / 1000000) * dZ
  }

  /**
   * @description Bootstrapping the layers with initial values for temperature and heat flow.
   * @param {Array.<{tTop:number, tBot:number, qTop:number, qBot:number, k:number, dZ:number, a:number, layerType:string, color:string}>} layers
   * @param {number} t0 °C
   * @param {number} q0 mW/m^2 10^-3
   */
  function bootstrapping(layers, t0, q0) {
    const CRUST_LAYER_TYPES = new Set(['upper_crust', 'middle_crust', 'lower_crust'])
    const crustLayers = layers.filter((l) => CRUST_LAYER_TYPES.has(l.layerType))
    if (crustLayers.length === 0) return layers

    // Surface values enter at the top of the first crust layer
    const first = crustLayers[0]
    first.tTop = t0
    first.qTop = q0 / 1000 // mW/m^2 -> W/m^2

    let temp = t0

    for (let ix = 0; ix < crustLayers.length; ix++) {
      const l = crustLayers[ix]

      l.qBot = calcHeatFlowBottom(l.qTop, l.a, l.dZ)
      temp = temp + calcTemperature(l.qTop, l.dZ, l.k, l.a)
      l.tBot = temp

      const next = crustLayers[ix + 1]
      if (next) {
        next.tTop = l.tBot
        next.qTop = l.qBot
      }
    }

    console.log(layers)
    return layers
  }
  // function bootstrapping(layers, t0, q0) {
  //   // q0 mW 10^-3 (Milliwatt)
  //   // ground surface temperature = top temperature of the first layer
  //   layers[0].tTop = t0
  //   // q at surface from mW to W
  //   layers[0].qTop = q0 / 1000
  //   // initial value for temperature
  //   let temp = structuredClone(t0)

  //   for (let ix = 0; ix < layers.length; ix++) {
  //     // if (['water', 'ice'].includes(layers[ix].layerType)) continue

  //     let l = layers[ix]
  //     // calc q at the bottom if the ix layer
  //     l.qBot = calcHeatFlowBottom(l.qTop, l.a, l.dZ)
  //     // sum temperature
  //     temp = temp + calcTemperature(l.qTop, l.dZ, l.k, l.a)
  //     l.tBot = structuredClone(temp)
  //     // console.log('akk temp: ' + temp)
  //     if (ix < layers.length - 1) {
  //       layers[ix + 1].tTop = l.tBot
  //       layers[ix + 1].qTop = l.qBot
  //     }
  //   }

  //   return layers
  // }

  return { bootstrapping }
}
