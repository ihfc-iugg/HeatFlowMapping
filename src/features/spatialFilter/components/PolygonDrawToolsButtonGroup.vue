<script setup>
import { useSpatialFilterStore } from '@/shared/stores/spatialFilter'
import { useMaplibreStore } from '@/shared/stores/maplibre'
import { useDrawStore } from '@/shared/stores/draw'
import BoundingBoxSVG from '@/shared/assets/icons/bounding-box-circles-bootstrap.svg'
import HandIndexSVG from '@/shared/assets/icons/hand-index-bootstrap.svg'
import TrashSVG from '@/shared/assets/icons/trash-bootstrap.svg'
import { removePrevious, getFeature } from '../service'
import { buildWithinFilterExpression } from '@/domain/maplibre/styling/filter/buildFilterExpressions'

const spatialFilter = useSpatialFilterStore()
const maplibre = useMaplibreStore()
const draw = useDrawStore()
const featureInfoControl = maplibre.controls.get('featureInfo')

/**
 * @description
 */
function onDelete() {
  if (Object.keys(spatialFilter.container).length === 0) return
  const polygonID = spatialFilter.container[spatialFilter.uuid].drawId
  draw.tools.deselectFeature(polygonID)
  draw.tools.removeFeatures([polygonID])
  spatialFilter.removeFilter()
}

/**
 * @description
 * @param {String} id
 * @param {Array} features
 */
function onFinish(id, features) {
  const feature = getFeature(id, features)
  const expression = buildWithinFilterExpression(feature)
  spatialFilter.setFilter(spatialFilter.uuid, feature, expression)
}

/**
 * @description Logic for drawing polygons.
 *
 */
draw.tools.on('finish', (id, context) => {
  const features = draw.tools.getSnapshot()
  const feature = features.filter((feature) => feature.id === id)[0]
  if (feature.geometry.type === 'Polygon') {
    spatialFilter.addFilterObject()
    if (context.action === 'draw') {
      removePrevious(id, features, draw.tools)
      spatialFilter.setDrawID(id)
      onFinish(id, features)
      draw.tools.setMode('select')
    } else if (context.action === 'dragFeature') {
      onFinish(id, features)
    } else if (context.action === 'dragCoordinate') {
      onFinish(id, features)
    } else if (context.action === 'dragCoordinateResize') {
      onFinish(id, features)
    }
  }
})
</script>

<template>
  <div class="d-flex align-items-center">
    <p class="flex-grow-1 mb-0">Filter points within a user-defined polygon</p>

    <div
      class="btn-group-vertical"
      role="group"
      aria-label="Basic radio toggle button group"
      @click="featureInfoControl._disableFeatureInfo()"
    >
      <input
        type="radio"
        class="btn-check"
        name="btn-radio-filter-draw-toolbox"
        id="btnFilterradio1"
        autocomplete="off"
      />
      <label
        class="btn btn-outline-success"
        for="btnFilterradio1"
        title="Draw Polygon"
        @click="draw.tools.setMode('polygon')"
      >
        <BoundingBoxSVG />
      </label>

      <input
        type="radio"
        class="btn-check"
        name="btn-radio-filter-draw-toolbox"
        id="btnFilterradio2"
        autocomplete="off"
      />
      <label
        class="btn btn-outline-success"
        for="btnFilterradio2"
        title="Select Polygon"
        @click="draw.tools.setMode('select')"
      >
        <HandIndexSVG />
      </label>

      <input
        type="radio"
        class="btn-check"
        name="btn-radio-filter-draw-toolbox"
        id="btnFilterradio3"
        autocomplete="off"
      />
      <label
        class="btn btn-outline-success"
        for="btnFilterradio3"
        title="Delete Selected Polygon"
        @click="onDelete()"
      >
        <TrashSVG />
      </label>
    </div>
  </div>
</template>

<style></style>
