<script setup>
import { defineEmits } from 'vue'
import { useMaplibreStore } from '@/shared/stores/maplibre'
import { usePanelSwitcherStore } from '@/shared/stores/panelSwitcher'
import { useDrawStore } from '@/shared/stores/draw'
import { useGHFDBStore } from '@/shared/stores/ghfdb'
import { useTemperatureProfileStore } from '../stores/temperatureProfile'
import { removePreviousPoints, highlightNearestPoint, nearestPoint } from '../service'
import { GHFDB } from '@/shared/constants/geoData'
import { CIRCLE } from '@/shared/constants/application'

import GeoAltSVG from '@/shared/assets/icons/geo-alt-bootstrap.svg'
import HandIndexSVG from '@/shared/assets/icons/hand-index-bootstrap.svg'
import TrashSVG from '@/shared/assets/icons/trash-bootstrap.svg'

const panelSwitcher = usePanelSwitcherStore()
const maplibre = useMaplibreStore()
const draw = useDrawStore()
const ghfdb = useGHFDBStore()
const tempProfile = useTemperatureProfileStore()
const featureInfoControl = maplibre.controls.get('featureInfo')

const emit = defineEmits(['pointDeleted'])

/**
 * @description
 */
function deletePoint() {
  emit('pointDeleted')
}

/**
 * @description
 */
function onDelete() {
  if (tempProfile.geoPoint) {
    const pointID = tempProfile.geoPoint.id
    draw.tools.deselectFeature(pointID)
    draw.tools.removeFeatures([pointID])
    tempProfile.layers = []
    tempProfile.geoPoint = null
    tempProfile.nearestPoint = null
    tempProfile.screenPoint = { x: null, y: null }
    tempProfile.mapBoundsSW = { lng: null, lat: null }
    tempProfile.mapBoundsNE = { lng: null, lat: null }
    tempProfile.mapCanvas = { width: null, height: null }
    maplibre.map.setPaintProperty(GHFDB.R2024.id, 'circle-color', CIRCLE.styling.defaultColor)
  }
}

/**
 * @description Logic for drawing polygons.
 */
draw.tools.on('finish', async (id, context) => {
  const features = draw.tools.getSnapshot()
  const feature = features.filter((feature) => feature.id === id)[0]
  if (feature.geometry.type === 'Point') {
    if (context.action === 'draw') {
      const pointsToRemove = removePreviousPoints(feature.id, features)
      draw.tools.removeFeatures(pointsToRemove)
      tempProfile.geoPoint = feature
      tempProfile.nearestPoint = nearestPoint(tempProfile.geoPoint, ghfdb.geojson)
      const highlightNearesPoint = highlightNearestPoint(tempProfile.nearestPoint.id)
      maplibre.map.setPaintProperty(GHFDB.R2024.id, 'circle-color', highlightNearesPoint)
      draw.tools.setMode('select')
    } else if (context.action === 'dragFeature') {
      tempProfile.geoPoint = feature
      tempProfile.nearestPoint = nearestPoint(tempProfile.geoPoint, ghfdb.geojson)
      const highlightNearesPoint = highlightNearestPoint(tempProfile.nearestPoint.id)
      maplibre.map.setPaintProperty(GHFDB.R2024.id, 'circle-color', highlightNearesPoint)
    } else if (context.action === 'dragCoordinate') {
      tempProfile.geoPoint = feature
      tempProfile.nearestPoint = nearestPoint(tempProfile.geoPoint, ghfdb.geojson)
      const highlightNearesPoint = highlightNearestPoint(tempProfile.nearestPoint.id)
      maplibre.map.setPaintProperty(GHFDB.R2024.id, 'circle-color', highlightNearesPoint)
    } else if (context.action === 'dragCoordinateResize') {
      tempProfile.geoPoint = feature
    }
  }
})

/**
 * @description
 */
maplibre.map.on('click', async function (e) {
  if (panelSwitcher.selected.id == 'analysis') {
    tempProfile.screenPoint = e.point
    tempProfile.mapBoundsSW = maplibre.map.getBounds()._sw
    tempProfile.mapBoundsNE = maplibre.map.getBounds()._ne
    tempProfile.mapCanvas = maplibre.map.getCanvas()
  }
})
</script>

<template>
  <div class="d-flex align-items-center">
    <p class="flex-grow-1 mb-0">Draw a point where your digital borehole should be calculated</p>
    <div
      class="btn-group-vertical"
      role="group"
      aria-label="Basic radio toggle button group"
      @click="featureInfoControl._disableFeatureInfo()"
    >
      <input
        type="radio"
        class="btn-check"
        name="btn-radio-temp-profile-draw-toolbox"
        id="btnRadioTempPoint"
        autocomplete="off"
      />
      <label
        class="btn btn-outline-success"
        for="btnRadioTempPoint"
        title="Draw Point"
        @click="draw.tools.setMode('point')"
      >
        <GeoAltSVG />
      </label>

      <input
        type="radio"
        class="btn-check"
        name="btn-radio-temp-profile-draw-toolbox"
        id="btnRadioTempSelect"
        autocomplete="off"
      />
      <label
        class="btn btn-outline-success"
        for="btnRadioTempSelect"
        title="Select Point"
        @click="draw.tools.setMode('select')"
      >
        <HandIndexSVG />
      </label>

      <input
        type="radio"
        class="btn-check"
        name="btn-radio-temp-profile-draw-toolbox"
        id="btnRadioTempDelete"
        autocomplete="off"
      />
      <label
        class="btn btn-outline-success"
        for="btnRadioTempDelete"
        title="Delete Point"
        @click="(onDelete(), deletePoint())"
      >
        <TrashSVG />
      </label>
    </div>
  </div>
</template>

<style></style>
