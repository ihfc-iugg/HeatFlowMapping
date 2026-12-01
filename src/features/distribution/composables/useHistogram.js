export function useHistogram() {
  /**
   * @description Plots a histogram of the selected property values.
   * @param {Array} data - The values of the selected property.
   * @param {String} property
   * @param {String} dataType
   */
  function generatePlotPamareter(data, property, dataType, dataSchema) {
    const trace = {
      x: data,
      type: 'histogram',
      marker: {
        color: 'rgba(227,30,36,1.0)'
      }
    }

    let xText = dataSchema.properties[property].title
    if (dataType === 'number') {
      xText = xText + ' [' + dataSchema.properties[property].units + ']'
    }

    const layout = {
      margin: { l: 30, r: 0, t: 10, b: 35 },
      xaxis: {
        title: {
          text: xText,
          standoff: 15
        },
        automargin: true
      },
      yaxis: {
        anchor: 'free',
        title: {
          text: 'Number of values'
        },
        domain: [0, 0],
        position: 0.05
      }
    }

    const plotData = [trace]
    return [plotData, layout]
  }

  /**
   * @description
   * @param {Array} data
   */
  function countNull(data) {
    return data.length - data.filter((n) => n).length
  }

  return { generatePlotPamareter, countNull }
}
