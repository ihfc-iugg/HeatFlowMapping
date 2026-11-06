import { createApp } from 'vue'
import App from './App.vue'
import { useNewSchemaStore } from '../shared/stores/schema.js'
import { SCHEMA } from '../shared/constants/globalHeatFlowDatabase.js'

import { Buffer } from 'buffer'

// import global css styles
import '@/shared/assets/scss/bootstrap.scss'
import '@/shared/assets/scss/legendControl.scss'
import 'bootstrap/dist/js/bootstrap.js'
import 'maplibre-gl/dist/maplibre-gl.css'
import '@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css'

import { createPinia } from 'pinia'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)

useNewSchemaStore(pinia).load(SCHEMA.r2024.url)

app.mount(document.getElementsByClassName('whfd-mapping')[0])

window.Buffer = window.Buffer || Buffer
