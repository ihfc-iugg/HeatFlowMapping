/**
 * Structure according to MapLibre Source and Layer
 */

export const GHFDB = Object.freeze({
  R2024: {
    id: 'R2024',
    title: 'GHFDB release 24',
    url: 'https://raw.githubusercontent.com/ihfc-iugg/ghfdb-portal/refs/heads/main/assets/ghfdb/IHFC_2024_GHFDB.zip',
    sourceType: 'geojson',
    layerType: 'circle',
    paint: {},
    layout: { visibility: 'visible' },
    attribution:
      'Group, G. H. F. D. A.; Fuchs, S.; Neumann, F.; Norden, B.; Balkan-Pazvantoglu, E.; Elbarbary, S.; Petrunin, A.; Beardsmore, G.; Harris, R.; Negrete-Aranda, R.; Poort, J.; Verdoya, M.; Liu, S.; Chambers, E.; Fuentes, K.; Sidigam, E. R.; Matiz-Leon, J. C.; Bencharef, M. H.; Mino, B. G.; Khaled, M. S.; et al. (2024): The Global Heat Flow Database: Release 2024. V. 2026.03. GFZ Data Services. https://doi.org/10.5880/fidgeo.2024.014'
  }
})

export const BASEMAPS = Object.freeze({
  OSM: {
    id: 'OSM',
    title: 'OpenStreetMap',
    url: 'https://a.tile.openstreetmap.org/{z}/{x}/{y}.png',
    sourceType: 'raster',
    layerType: 'raster',
    paint: {},
    layout: { visibility: 'visible' },
    attribution: '&copy; OpenStreetMap Contributors'
    // cardImage: 'https://a.tile.openstreetmap.org/0/0/0.png'
  },
  OTM: {
    id: 'OTM',
    title: 'OpenTopoMap',
    url: 'https://a.tile.opentopomap.org/{z}/{x}/{y}.png',
    sourceType: 'raster',
    layerType: 'raster',
    paint: {},
    layout: { visibility: 'none' },
    attribution:
      "Kartendaten: <a href='https://openstreetmap.org/copyright'>© OpenStreetMap-Mitwirkende</a>, <a href='http://viewfinderpanoramas.org/'>SRTM</a> | Kartendarstellung: <a href='https://opentopomap.org/'>© OpenTopoMap</a> <a href='https://creativecommons.org/licenses/by-sa/3.0/'>CC-BY-SA</a>"
    // cardImage: 'https://a.tile.opentopomap.org/0/0/0.png'
  },
  BATHYMETRY: {
    id: 'BATHYMETRY',
    title: 'World Bathymetry',
    url: 'https://services.ga.gov.au/gis/rest/services/World_Bathymetry_Base_Map/MapServer/WMTS/tile/1.0.0/World_Bathymetry_Base_Map/default/default028mm/{z}/{y}/{x}.png',
    sourceType: 'raster',
    layerType: 'raster',
    paint: {},
    layout: { visibility: 'none' },
    attribution:
      "Map tiles by <a href='https://ecat.ga.gov.au/geonetwork/srv/api/records/62030aca-329d-44b2-8b36-c74a5ac1f574'>World Bathymetry Base Map WMTS</a>, <a href='https://creativecommons.org/licenses/'>CC BY 4.0</a>"
    // cardImage:
    //   'https://services.ga.gov.au/gis/rest/services/World_Bathymetry_Base_Map/MapServer/WMTS/tile/1.0.0/World_Bathymetry_Base_Map/default/default028mm/0/0/0.png'
  },
  ESRI_PHYSICAL: {
    id: 'ESRIPHYSICAL',
    title: 'ESRI World Physical',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/{z}/{y}/{x}.png',
    sourceType: 'raster',
    layerType: 'raster',
    paint: {},
    layout: { visibility: 'none' },
    attribution: 'Tiles &copy; Esri &mdash; Source: US National Park Service'
    // cardImage:
    //   'https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/0/0/0.png'
  },
  ESRI_IMAGERY: {
    id: 'ESRI_IMAGERY',
    title: 'ESRI World Imagery',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}.png',
    sourceType: 'raster',
    layerType: 'raster',
    paint: {},
    layout: { visibility: 'none' },
    attribution:
      'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
    // cardImage:
    //   'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/0/0/0.png'
  },
  ESRI_OCEAN: {
    id: 'ESRI_OCEAN',
    title: 'ESRI Ocean Basemap',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Base/MapServer/tile/{z}/{y}/{x}.png',
    sourceType: 'raster',
    layerType: 'raster',
    paint: {},
    layout: { visibility: 'none' },
    attribution:
      'Tiles &copy; Esri &mdash; Sources: GEBCO, NOAA, CHS, OSU, UNH, CSUMB, National Geographic, DeLorme, NAVTEQ, and Esri'
    // cardImage:
    //   'https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Base/MapServer/tile/0/0/0.png'
  },
  WORLD_LIGHT_GRAY: {
    id: ' WORLD_LIGHT_GRAY',
    title: 'World Light Gray',
    url: 'https://server.arcgisonline.com/arcgis/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}.png',
    sourceType: 'raster',
    layerType: 'raster',
    paint: {},
    layout: { visibility: 'none' },
    attribution:
      'Sources: Esri, HERE, Garmin, © OpenStreetMap contributors, and the GIS User Community'
    // cardImage:
    //   'https://server.arcgisonline.com/arcgis/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/0/0/0.png'
  },
  BLUEMARBEL: {
    id: 'BLUEMARBEL',
    title: 'Bluemarble',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:basemap_bluemarble/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    // 'https://server.arcgisonline.com/arcgis/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}.png',
    sourceType: 'raster',
    layerType: 'raster',
    paint: {},
    layout: { visibility: 'none' },
    attribution: 'Reto Stöckli, NASA Earth Observatory / Goddard Space Flight Center (GSFC)'
    // cardImage:
    //   'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:basemap_bluemarble/EPSG:3857x2/EPSG:3857x2:0/0/0?format=image/png'
    // 'https://server.arcgisonline.com/arcgis/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/0/0/0.png',
  }
})

export const CRUST1 = Object.freeze({
  ICE: {
    id: 'ICE',
    title: 'CRUST1.0 Ice Thickness',
    // wmsLayer: 'geonode:crust1_rho_r01_ice_thickness',
    wmsLayer: 'geonode:crust1_rho_r01_ice_thickness_epsg3857',
    // url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crust1_ice_thickness/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crust1_rho_r01_ice_thickness_epsg3857/EPSG:3857/EPSG:3857:{z}/{y}/{x}?format=image/png',
    sourceType: 'raster',
    layerType: 'raster',
    paint: {},
    layout: { visibility: 'none' },
    attribution:
      'Laske, G., Masters., G., Ma, Z. and Pasyanos, M., Update on CRUST1.0 - A 1-degree Global Model of Earths Crust, Geophys. Res. Abstracts, 15, Abstract EGU2013-2658, 2013. <br/> https://igppweb.ucsd.edu/~gabi/rem.html; '
  },
  WATER: {
    id: 'WATER',
    title: 'CRUST1.0 Water Thickness',
    wmsLayer: 'geonode:crust1_rho_r01_water_thickness_epsg3857',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crust1_rho_r01_water_thickness_epsg3857/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    sourceType: 'raster',
    layerType: 'raster',
    paint: {},
    layout: { visibility: 'none' },
    attribution:
      'Laske, G., Masters., G., Ma, Z. and Pasyanos, M., Update on CRUST1.0 - A 1-degree Global Model of Earths Crust, Geophys. Res. Abstracts, 15, Abstract EGU2013-2658, 2013. <br/> https://igppweb.ucsd.edu/~gabi/rem.html; '
  },
  UPPER_CRUST: {
    id: 'UPPER_CRUST',
    title: 'CRUST1.0 Upper Crust Thickness',
    wmsLayer: 'geonode:crust1_rho_r01_upper_crust_thickness_epsg3857',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crust1_rho_r01_upper_crust_thickness_epsg3857/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    sourceType: 'raster',
    layerType: 'raster',
    paint: {},
    layout: { visibility: 'none' },
    attribution:
      'https://igppweb.ucsd.edu/~gabi/rem.html; Laske, G., Masters., G., Ma, Z. and Pasyanos, M., Update on CRUST1.0 - A 1-degree Global Model of Earths Crust, Geophys. Res. Abstracts, 15, Abstract EGU2013-2658, 2013.'
  },
  MIDDLE_CRUST: {
    id: 'MIDDLE_CRUST',
    title: 'CRUST1.0 Middle Crust Thickness',
    wmsLayer: 'geonode:crust1_rho_r01_middle_crust_thickness_epsg3857',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crust1_rho_r01_middle_crust_thickness_epsg3857/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    sourceType: 'raster',
    layerType: 'raster',
    paint: {},
    layout: { visibility: 'none' },
    attribution:
      'https://igppweb.ucsd.edu/~gabi/rem.html; Laske, G., Masters., G., Ma, Z. and Pasyanos, M., Update on CRUST1.0 - A 1-degree Global Model of Earths Crust, Geophys. Res. Abstracts, 15, Abstract EGU2013-2658, 2013.'
  },
  LOWER_CRUST: {
    id: 'LOWER_CRUST',
    title: 'CRUST1.0 Lower Crust Thickness',
    wmsLayer: 'geonode:crust1_rho_r01_lower_crust_thickness_epsg3857',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crust1_rho_r01_lower_crust_thickness_epsg3857/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    sourceType: 'raster',
    layerType: 'raster',
    paint: {},
    layout: { visibility: 'none' },
    attribution:
      'https://igppweb.ucsd.edu/~gabi/rem.html; Laske, G., Masters., G., Ma, Z. and Pasyanos, M., Update on CRUST1.0 - A 1-degree Global Model of Earths Crust, Geophys. Res. Abstracts, 15, Abstract EGU2013-2658, 2013.'
  }
})

export const NOAA = Object.freeze({
  NOAA: {
    id: 'NOAA',
    title: 'NOAA Global Surface Temperature',
    wmsLayer: '',
    url: '',
    sourceType: '',
    layerType: '',
    paint: {},
    layout: { visibility: 'none' },
    attribution:
      'Huang, Boyin; Yin, Xungang; Menne, Matthew J.; Vose, Russell S.; and Zhang, Huai-Min. 2024. NOAA Global Surface Temperature Dataset (NOAAGlobalTemp), Version 6.0. [indicate subset used]. NOAA National Centers for Environmental Information. https://doi.org/10.25921/rzxg-p717.'
  }
})

export const ECM1 = Object.freeze({
  DEPTH2MOHO: {
    id: 'DEPTH2MOHO',
    title: 'ECM1 Depth 2 Moho',
    wmsLayer: 'geonode:depth2moho_ecm1',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:depth2moho_ecm1/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    sourceType: '',
    layerType: '',
    paint: {},
    layout: { visibility: 'none' },
    attribution: ''
  },
  HCC: {
    id: 'HCC',
    title: 'ECM1 Hcc',
    wmsLayer: '',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crustmaplayers/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    sourceType: '',
    layerType: '',
    paint: {},
    layout: { visibility: 'none' },
    attribution: ''
  },
  ICE_THICKNESS: {
    id: 'ICE_THICKNESS',
    title: 'ECM1 Ice Thickness',
    wmsLayer: 'geonode:icethickness_ecm1',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:icethickness_ecm1/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    sourceType: '',
    layerType: '',
    paint: {},
    layout: { visibility: 'none' },
    attribution: ''
  },
  WATER_THICKNESS: {
    id: 'WATER_THICKNESS',
    title: 'ECM Water Thickness',
    wmsLayer: 'geonode:waterthickness_ecm1',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:waterthickness_ecm1/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    sourceType: '',
    layerType: '',
    paint: {},
    layout: { visibility: 'none' },
    attribution: ''
  },
  HC: {
    id: 'HC',
    title: 'ECM1 Hc',
    wmsLayer: 'geonode:hc_ecm1',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:hc_ecm1/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    sourceType: '',
    layerType: '',
    paint: {},
    layout: { visibility: 'none' },
    attribution: ''
  },
  CRUST_MAP_LAYERS: {
    id: 'CRUSTMAPLAYERS',
    title: 'ECM1 Crust Map Layers',
    wmsLayer: 'geonode:crustmaplayers',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crustmaplayers/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    sourceType: '',
    layerType: '',
    paint: {},
    layout: { visibility: 'none' },
    attribution: ''
  }
})

export const GST = Object.freeze({
  GST1: {
    id: 'GST1',
    title: 'GST-1 global sediment thickness',
    wmsLayer: 'geonode:gst14_wgs84',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:gst14_wgs84/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    sourceType: '',
    layerType: '',
    paint: {},
    layout: { visibility: 'none' },
    attribution: ''
  }
})

export const GEM = Object.freeze({
  ACTIVE_FAULTS: {
    id: 'ACTIVE_FAULTS',
    title: 'GEM Active Faults',
    wmsLayer: 'geonode:gem_active_faults',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:gst14_wgs84/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    sourceType: '',
    layerType: '',
    paint: {},
    layout: { visibility: 'none' },
    attribution:
      'Styron, R. and Pagani, M. (2020), The GEM Global Active Faults Database. Earthquake Spectra, 36: 160-180. https://doi.org/10.1177/8755293020944182'
  },
  ACTIVE_FAULTS_HARMONIZED: {
    id: 'ACTIVE_FAULTS_HARMONIZED',
    title: 'GEM Active Faults Harmonized',
    wmsLayer: 'geonode:gem_active_faults_harmonized',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:gst14_wgs84/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    sourceType: '',
    layerType: '',
    paint: {},
    layout: { visibility: 'none' },
    attribution:
      'Styron, R. and Pagani, M. (2020), The GEM Global Active Faults Database. Earthquake Spectra, 36: 160-180. https://doi.org/10.1177/8755293020944182'
  }
})

export const VOLCANOES = Object.freeze({
  PLEISTOCENE: {
    id: 'PLEISTOCENE',
    title: 'Pleistocene Volcanoes',
    wmsLayer: 'geonode:pleistocene_volcanoes',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:pleistocene_volcanoes/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    sourceType: '',
    layerType: '',
    paint: {},
    layout: { visibility: 'none' },
    attribution:
      'Global Volcanism Program, 2024. [Database] Volcanoes of the World (v. 5.2.8; 6 May 2025). Distributed by Smithsonian Institution, compiled by Venzke, E. https://doi.org/10.5479/si.GVP.VOTW5-2024.5.2'
  },
  Holocene: {
    id: 'Holocene ',
    title: 'Holocene Volcanoes',
    wmsLayer: 'geonode:holocene_volcanoes',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:holocene_volcanoes/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    sourceType: '',
    layerType: '',
    paint: {},
    layout: { visibility: 'none' },
    attribution:
      'Global Volcanism Program, 2024. [Database] Volcanoes of the World (v. 5.2.8; 6 May 2025). Distributed by Smithsonian Institution, compiled by Venzke, E. https://doi.org/10.5479/si.GVP.VOTW5-2024.5.2'
  }
})

export const SPRINGS = Object.freeze({
  GLOBAL_THERMAL: {
    id: 'GLOBAL_THERMAL',
    title: 'Global thermal spring',
    wmsLayer: 'geonode:1_67_2022_3_115_moesm2_esm',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:1_67_2022_3_115_moesm2_esm/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    sourceType: '',
    layerType: '',
    paint: {},
    layout: { visibility: 'none' },
    attribution:
      'Tamburello, G., Chiodini, G., Ciotoli, G. et al. Global thermal spring distribution and relationship to endogenous and exogenous factors. Nat Commun 13, 6378 (2022). https://doi.org/10.1038/s41467-022-34115-w'
  }
})

export const PROVINCES_PLATES = Object.freeze({
  OC_BOUNDARIES: {
    id: 'OC_BOUNDARIES',
    title: 'OC Boundaries',
    wmsLayer: 'geonode:oc_boundaries',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:oc_boundaries/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    sourceType: '',
    layerType: '',
    paint: {},
    layout: { visibility: 'none' },
    attribution:
      'Derrick Hasterok, Jacqueline A. Halpin, Alan S. Collins, Martin Hand, Corné Kreemer, Matthew G. Gard, Stijn Glorie, New Maps of Global Geological Provinces and Tectonic Plates, Earth-Science Reviews, Volume 231, 2022, 104069, ISSN 0012-8252, https://doi.org/10.1016/j.earscirev.2022.104069 '
  },
  PLATES: {
    id: 'PLATES',
    title: 'Plates',
    wmsLayer: 'geonode:plates',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:plates/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    sourceType: '',
    layerType: '',
    paint: {},
    layout: { visibility: 'none' },
    attribution:
      'Derrick Hasterok, Jacqueline A. Halpin, Alan S. Collins, Martin Hand, Corné Kreemer, Matthew G. Gard, Stijn Glorie, New Maps of Global Geological Provinces and Tectonic Plates, Earth-Science Reviews, Volume 231, 2022, 104069, ISSN 0012-8252, https://doi.org/10.1016/j.earscirev.2022.104069 '
  },
  CRATONS: {
    id: 'CRATONS',
    title: 'Cratons',
    wmsLayer: 'geonode:cratons',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:cratons/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    sourceType: '',
    layerType: '',
    paint: {},
    layout: { visibility: 'none' },
    attribution:
      'Derrick Hasterok, Jacqueline A. Halpin, Alan S. Collins, Martin Hand, Corné Kreemer, Matthew G. Gard, Stijn Glorie, New Maps of Global Geological Provinces and Tectonic Plates, Earth-Science Reviews, Volume 231, 2022, 104069, ISSN 0012-8252, https://doi.org/10.1016/j.earscirev.2022.104069'
  },
  GLOBAL_GPRV: {
    id: 'GLOBAL_GPRV',
    title: 'Global Geological Provinces',
    wmsLayer: 'geonode:global_gprv',
    url: 'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:global_gprv/EPSG:3857x2/EPSG:3857x2:{z}/{y}/{x}?format=image/png',
    sourceType: '',
    layerType: '',
    paint: {},
    layout: { visibility: 'none' },
    attribution:
      'Derrick Hasterok, Jacqueline A. Halpin, Alan S. Collins, Martin Hand, Corné Kreemer, Matthew G. Gard, Stijn Glorie, New Maps of Global Geological Provinces and Tectonic Plates, Earth-Science Reviews, Volume 231, 2022, 104069, ISSN 0012-8252, https://doi.org/10.1016/j.earscirev.2022.104069 '
  }
})
