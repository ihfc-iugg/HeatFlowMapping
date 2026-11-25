<script setup>
import { defineEmits } from 'vue'
import { restrictLineCoordinatesToTwoPoints, removePreviousLineStrings } from '../service'

import SlashSVG from '@/shared/assets/icons/slash-lg-bootstrap.svg'
import HandIndexSVG from '@/shared/assets/icons/hand-index-bootstrap.svg'
import TrashSVG from '@/shared/assets/icons/trash-bootstrap.svg'

import { useCrossSectionStore } from '../stores/crossSection'
import { useMaplibreStore } from '@/shared/stores/maplibre'
import { useDrawStore } from '@/shared/stores/draw'
import { removeLayerAndSource, addLineStringLable, addOrientedBBoxToMap } from '../service'
import { buildCasePaintProperty } from '@/domain/maplibre/styling/paint/buildPaintProerty'
import { GHFDB } from '@/shared/constants/geoData'
import { CIRCLE } from '@/shared/constants/application'

const crossSection = useCrossSectionStore()
const maplibre = useMaplibreStore()
const draw = useDrawStore()
const featureInfoControl = maplibre.controls.get('featureInfo')

const emit = defineEmits(['lineStringDeleted'])

/**
 * @description
 * @param {String} property
 * @param {String} dataType
 */
function deleteLineString() {
  emit('lineStringDeleted')
}

/**
 * @description
 */
function onDelete() {
  if (!crossSection.lineString) return
  // remove corridor polygon
  removeLayerAndSource([crossSection.orientedBBoxId], crossSection.orientedBBoxId, maplibre.map)

  // remove labels
  const layers = [
    crossSection.orientedBBoxLabelId + 'Title',
    crossSection.orientedBBoxLabelId + 'Circle'
  ]
  removeLayerAndSource(layers, crossSection.orientedBBoxLabelId, maplibre.map)

  // remove lineString from terradraw
  const lineStringID = crossSection.lineString.id
  draw.tools.deselectFeature(lineStringID)
  draw.tools.removeFeatures([lineStringID])
  crossSection.lineString = null
  maplibre.map.setBearing(0)
  maplibre.map.setPaintProperty(GHFDB.R2024.id, 'circle-color', CIRCLE.styling.defaultColor)
}

/**
 * @description
 * @param {Object} feature
 */
function onFinish(feature) {
  crossSection.lineString = feature
  addLineStringLable(feature, crossSection.orientedBBoxLabelId, maplibre.map)
  addOrientedBBoxToMap(crossSection.orientedBBox, crossSection.orientedBBoxId, maplibre.map)

  const expression = buildCasePaintProperty(
    crossSection.idsOfPntWithin,
    CIRCLE.styling.defaultColor,
    CIRCLE.styling.highlightColor
  )
  maplibre.map.setPaintProperty(GHFDB.R2024.id, 'circle-color', expression)
}

/**
 * @description Logic for drawing polygons.
 *
 */
draw.tools.on('finish', (id, context) => {
  const features = draw.tools.getSnapshot()
  const feature = features.filter((feature) => feature.id === id)[0]

  if (feature.geometry.type === 'LineString') {
    if (context.action === 'draw') {
      const featuresToRemove = removePreviousLineStrings(feature.id, features)
      draw.tools.removeFeatures(featuresToRemove)
      let restrictedGeometry = restrictLineCoordinatesToTwoPoints(feature)
      draw.tools.updateFeatureGeometry(feature.id, restrictedGeometry)
      onFinish(feature)
      draw.tools.setMode('select')
    } else if (context.action === 'dragFeature') {
      onFinish(feature)
    } else if (context.action === 'dragCoordinate') {
      onFinish(feature)
    } else if (context.action === 'dragCoordinateResize') {
      onFinish(feature)
    }
  }
})
</script>

<template>
  <div class="d-flex align-items-center">
    <p class="flex-grow-1 mb-0">
      Draw a line onto which the selected data points are projected. A line is restricted to two
      coordintes to avoid complexity
    </p>

    <div
      class="btn-group-vertical"
      role="group"
      aria-label="Basic radio toggle button group"
      @click="featureInfoControl._disableFeatureInfo()"
    >
      <input
        type="radio"
        class="btn-check"
        name="btn-radio-cross-section-draw-toolbox"
        id="btnRadioCrossSectionLine"
        autocomplete="off"
      />
      <label
        class="btn btn-outline-success"
        for="btnRadioCrossSectionLine"
        title="Draw Line"
        @click="draw.tools.setMode('linestring')"
      >
        <SlashSVG />
      </label>

      <input
        type="radio"
        class="btn-check"
        name="btn-radio-cross-section-draw-toolbox"
        id="btnRadioCrossSectionSelect"
        autocomplete="off"
      />
      <label
        class="btn btn-outline-success"
        for="btnRadioCrossSectionSelect"
        title="Select Line"
        @click="draw.tools.setMode('select')"
      >
        <HandIndexSVG />
      </label>

      <input
        type="radio"
        class="btn-check"
        name="btn-radio-cross-section-draw-toolbox"
        id="btnRadioCrossSectionDelete"
        autocomplete="off"
      />
      <label
        class="btn btn-outline-success"
        for="btnRadioCrossSectionDelete"
        title="Delete Line"
        @click="(onDelete(), deleteLineString())"
      >
        <TrashSVG />
      </label>
    </div>
  </div>
</template>

<style></style>
