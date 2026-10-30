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
  // R2027: {
  //   id: 'ghfdb_r_2027',
  //   name: 'GHFDB release 2027',
  //   // release: 2027,
  //   url: 'https://raw.githubusercontent.com/ihfc-iugg/ghfdb-portal/refs/heads/main/assets/ghfdb/IHFC_2024_GHFDB.zip',
  //   sourceType: 'geojson',
  //   layerType: 'circle',
  //   paint: {},
  //   layout: { visibility: 'none' },
  //   attribution: ''
  // }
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
  general: {
    id: 'crust1_general',
    title: 'CRUST1.0 Crustal Model',
    wmsUrl: 'https://sdi.gfz.de/geoserver/ows',
    cardImage: '',
    tiles: '',
    attribution:
      'Laske, G., Masters., G., Ma, Z. and Pasyanos, M., Update on CRUST1.0 - A 1-degree Global Model of Earths Crust, Geophys. Res. Abstracts, 15, Abstract EGU2013-2658, 2013.<br/> https://igppweb.ucsd.edu/~gabi/rem.html; '
  },
  ice: {
    id: 'ice',
    title: 'CRUST1.0 Ice Thickness',
    // wmsLayer: 'geonode:crust1_rho_r01_ice_thickness',
    wmsLayer: 'geonode:crust1_rho_r01_ice_thickness_epsg3857',
    cardImage:
      'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crust1_rho_r01_ice_thickness/EPSG:3857x2/EPSG:3857x2:0/0/0?format=image/png',
    tiles:
      'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crust1_rho_r01_ice_thickness/EPSG:3857x2/EPSG:3857x2:{z}/{x}/{y}?format=image/png',
    attribution:
      'Laske, G., Masters., G., Ma, Z. and Pasyanos, M., Update on CRUST1.0 - A 1-degree Global Model of Earths Crust, Geophys. Res. Abstracts, 15, Abstract EGU2013-2658, 2013. <br/> https://igppweb.ucsd.edu/~gabi/rem.html; '
  },
  water: {
    id: 'water',
    title: 'CRUST1.0 Water Thickness',
    wmsLayer: 'geonode:crust1_rho_r01_water_thickness_epsg3857',
    cardImage:
      'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crust1_rho_r01_water_thickness/EPSG:3857x2/EPSG:3857x2:0/0/0?format=image/png',
    tiles:
      'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crust1_rho_r01_water_thickness/EPSG:3857x2/EPSG:3857x2:{z}/{x}/{y}?format=image/png',
    attribution:
      'Laske, G., Masters., G., Ma, Z. and Pasyanos, M., Update on CRUST1.0 - A 1-degree Global Model of Earths Crust, Geophys. Res. Abstracts, 15, Abstract EGU2013-2658, 2013. <br/> https://igppweb.ucsd.edu/~gabi/rem.html; '
  },
  upper_crust: {
    id: 'upper_crust_thickness',
    title: 'CRUST1.0 Upper Crust Thickness',
    wmsLayer: 'geonode:crust1_rho_r01_upper_crust_thickness_epsg3857',
    cardImage:
      'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crust1_rho_r01_upper_crust_thickness/EPSG:3857x2/EPSG:3857x2:0/0/0?format=image/png',
    tiles:
      'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crust1_rho_r01_upper_crust_thickness/EPSG:3857x2/EPSG:3857x2:{z}/{x}/{y}?format=image/png',
    attribution:
      'https://igppweb.ucsd.edu/~gabi/rem.html; Laske, G., Masters., G., Ma, Z. and Pasyanos, M., Update on CRUST1.0 - A 1-degree Global Model of Earths Crust, Geophys. Res. Abstracts, 15, Abstract EGU2013-2658, 2013.'
  },
  middle_crust: {
    id: 'middle_crust_thickness',
    title: 'CRUST1.0 Middle Crust Thickness',
    wmsLayer: 'geonode:crust1_rho_r01_middle_crust_thickness_epsg3857',
    cardImage:
      'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crust1_rho_r01_middle_crust_thickness/EPSG:3857x2/EPSG:3857x2:0/0/0?format=image/png',
    tiles:
      'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crust1_rho_r01_middle_crust_thickness/EPSG:3857x2/EPSG:3857x2:{z}/{x}/{y}?format=image/png',
    attribution:
      'https://igppweb.ucsd.edu/~gabi/rem.html; Laske, G., Masters., G., Ma, Z. and Pasyanos, M., Update on CRUST1.0 - A 1-degree Global Model of Earths Crust, Geophys. Res. Abstracts, 15, Abstract EGU2013-2658, 2013.'
  },
  lower_crust: {
    id: 'lower_crust_thickness',
    title: 'CRUST1.0 Lower Crust Thickness',
    wmsLayer: 'geonode:crust1_rho_r01_lower_crust_thickness_epsg3857',
    cardImage:
      'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crust1_rho_r01_lower_crust_thickness/EPSG:3857x2/EPSG:3857x2:0/0/0?format=image/png',
    tiles:
      'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crust1_rho_r01_lower_crust_thickness/EPSG:3857x2/EPSG:3857x2:{z}/{x}/{y}?format=image/png',
    attribution:
      'https://igppweb.ucsd.edu/~gabi/rem.html; Laske, G., Masters., G., Ma, Z. and Pasyanos, M., Update on CRUST1.0 - A 1-degree Global Model of Earths Crust, Geophys. Res. Abstracts, 15, Abstract EGU2013-2658, 2013.'
  }
})

export const NOAA = Object.freeze({
  noaa: {
    id: 'noaa',
    title: 'NOAA Global Surface Temperature',
    // cardImage:
    //   'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crust1_rho_r01_ice_thickness/EPSG:3857x2/EPSG:3857x2:0/0/0?format=image/png',
    // tiles:
    //   'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crust1_rho_r01_ice_thickness/EPSG:3857x2/EPSG:3857x2:{z}/{x}/{y}?format=image/png',
    attribution:
      'Huang, Boyin; Yin, Xungang; Menne, Matthew J.; Vose, Russell S.; and Zhang, Huai-Min. 2024. NOAA Global Surface Temperature Dataset (NOAAGlobalTemp), Version 6.0. [indicate subset used]. NOAA National Centers for Environmental Information. https://doi.org/10.25921/rzxg-p717.'
  }
})

export const ECM1 = Object.freeze({
  ecm1: {
    id: 'ecm1',
    title: 'Earth Crustal Model 1',
    // cardImage:
    //   'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crust1_rho_r01_ice_thickness/EPSG:3857x2/EPSG:3857x2:0/0/0?format=image/png',
    // tiles:
    //   'https://sdi.gfz.de/geoserver/gwc/service/wmts/rest/geonode:crust1_rho_r01_ice_thickness/EPSG:3857x2/EPSG:3857x2:{z}/{x}/{y}?format=image/png',
    attribution:
      'Mooney, W. D., Barrera-Lopez, C., Suárez, M. G., & Castelblanco, M. A. (2023). Earth Crustal Model 1 (ECM1): A 1° x 1° Global Seismic and Density Model. Earth-Science Reviews, 243, 104493. https://doi.org/10.1016/j.earscirev.2023.104493 '
  }
})
