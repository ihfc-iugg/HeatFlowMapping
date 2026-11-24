import schemaUrl from '@/shared/assets/data/Heatflow_worldAPI_Hardcoded.yaml?url'

export const DATASCHEMA = Object.freeze({
  R2024: {
    id: 'R2024',
    url: schemaUrl,
    parentProperties: [
      'q',
      'q_uncertainty',
      'name',
      'elevation',
      'environment',
      'p_comment',
      'corr_HP_flag',
      'total_depth_MD',
      'total_depth_TVD',
      'explo_method',
      'explo_purpose',
      'ID',
      'ID_parent',
      'Quality_Code'
    ]
  }
})
