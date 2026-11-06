import $RefParser from '@apidevtools/json-schema-ref-parser'

/**
 * @description Fetches the API data schema and sets the dataSchema, dataVersion, selectableProperties and numberProperties.
 * @param {String} url
 */
export async function loadApiSchema(url) {
  try {
    await $RefParser.dereference(url).then((apiSchema) => {
      return apiSchema.components.schemas.Measurement
    })
  } catch (error) {
    console.log('Error in dereferencing api schema: ' + error)
  }
}
