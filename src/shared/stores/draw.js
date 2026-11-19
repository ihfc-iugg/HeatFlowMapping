import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  TerraDraw,
  TerraDrawPointMode,
  TerraDrawLineStringMode,
  TerraDrawPolygonMode,
  TerraDrawSelectMode
} from 'terra-draw'
import { TerraDrawMapLibreGLAdapter } from 'terra-draw-maplibre-gl-adapter'
import { Map } from 'maplibre-gl'

export const useDrawStore = defineStore('Setup and access draw tool', () => {
  const tools = ref(null)
  //   const selectedFeature = ref(null)
  const pointMode = ref(
    new TerraDrawPointMode({
      styles: {
        pointColor: '#EA5E20',
        pointWidth: 4,
        pointOutlineColor: '#354F9E',
        pointOutlineWidth: 1
      }
    })
  )
  const lineMode = ref(
    new TerraDrawLineStringMode({
      pointLimit: 2,
      styles: {
        lineStringColor: '#EA5E20',
        lineStringWidth: 2
      }
    })
  )
  const polygonMode = ref(
    new TerraDrawPolygonMode({
      styles: {
        fillColor: '#EA5E20',
        fillOpacity: 0.2,
        outlineColor: '#354F9E',
        outlineWidth: 2
      }
    })
  )
  const selectMode = ref(
    new TerraDrawSelectMode({
      // Allow manual deselection of features
      allowManualDeselection: true, // this defaults to true - allows users to deselect by clicking on the map

      // Enable editing tools by Feature
      flags: {
        // Point
        point: {
          feature: {
            draggable: true
          }
        },

        // Polygon
        polygon: {
          feature: {
            draggable: true,
            coordinates: {
              midpoints: true,
              draggable: true,
              deletable: true
            }
          }
        },

        // Line
        linestring: {
          feature: {
            draggable: true,
            coordinates: {
              midpoints: false,
              draggable: true,
              deletable: true
            }
          }
        }
      },

      // Styles go here...
      styles: {
        // See Styling Guide for more information
      }
    })
  )

  /**
   * @description Initializes the TerraDraw tools with the provided MapLibre map instance.
   * @param {Map} map
   */
  function setDraw(map) {
    tools.value = new TerraDraw({
      adapter: new TerraDrawMapLibreGLAdapter({ map }),
      modes: [pointMode.value, lineMode.value, polygonMode.value, selectMode.value]
    })
    tools.value.start()
  }

  return {
    tools,
    setDraw
  }
})
