<script setup>
import SelectProperty from '@/shared/components/ui/SelectProperty.vue'
import { useCrossSectionStore } from '../stores/crossSection'
import { removeLayerAndSource, addOrientedBBoxToMap } from '../service'
import { useMaplibreStore } from '@/shared/stores/maplibre'
import { buildCasePaintProperty } from '@/domain/maplibre/styling/paint/buildPaintProerty'
import { GHFDB } from '@/shared/constants/geoData'
import { CIRCLE } from '@/shared/constants/application'

const crossSection = useCrossSectionStore()
const maplibre = useMaplibreStore()

/**
 * @description
 * @param {String} property
 * @param {String} dataType
 */
function handleSelection(property) {
  crossSection.property = property
}

function onInput() {
  removeLayerAndSource([crossSection.orientedBBoxId], crossSection.orientedBBoxId, maplibre.map)
  addOrientedBBoxToMap(crossSection.orientedBBox, crossSection.orientedBBoxId, maplibre.map)
  const expression = buildCasePaintProperty(
    crossSection.idsOfPntWithin,
    CIRCLE.styling.defaultColor,
    CIRCLE.styling.highlightColor
  )
  maplibre.map.setPaintProperty(GHFDB.R2024.id, 'circle-color', expression)
}
</script>

<template>
  <form class="was-validated">
    <div id="" class="form-text">Select a property to plot on the Y-axis</div>
    <SelectProperty @select="handleSelection" :of-type="'number'" />

    <div id="" class="form-text">Radius for the buffer around the line [1 - 500 km]</div>
    <input
      v-model="crossSection.lineOffset"
      type="number"
      class="form-control"
      id="radius"
      required
      min="1"
      max="500"
      @keydown.enter.prevent
      @input="onInput()"
    />
    <div class="invalid-feedback">Please enter a buffer radius within 1-500 km</div>
  </form>
</template>

<style></style>
