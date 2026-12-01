<script setup>
import InofoSVG from '@/shared/assets/icons/info-circle-bootstrap.svg'
import { useHistrogramStore } from '../store/histogram'
import { useHistogram } from '../composables/useHistogram'

const histogram = useHistrogramStore()
const { countNull } = useHistogram()
</script>

<template>
  <tbody>
    <tr>
      <th scope="row">
        Count total
        <CTooltip content="Number of features" placement="right">
          <template #toggler="{ on }">
            <CButton color="secondary" v-on="on">
              <InofoSVG />
            </CButton>
          </template>
        </CTooltip>
      </th>
      <td>{{ histogram.data.length }}</td>
    </tr>
    <tr>
      <th scope="row">
        Count null
        <CTooltip content="Number of features with no value" placement="right">
          <template #toggler="{ on }">
            <CButton color="secondary" v-on="on">
              <InofoSVG />
            </CButton>
          </template>
        </CTooltip>
      </th>
      <td>{{ countNull(histogram.data) }}</td>
    </tr>
  </tbody>
</template>
