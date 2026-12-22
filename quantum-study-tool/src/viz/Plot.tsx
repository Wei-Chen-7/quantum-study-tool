import createPlotlyComponent from 'react-plotly.js/factory';
import Plotly from 'plotly.js';

/**
 * The <Plot> component every visualization should use.
 *
 * `plotly.js` is aliased in package.json to Plotly's "basic" build, which has the
 * scatter/line, bar and pie traces and is about a quarter the size of the full
 * library (no maps, 3-D or WebGL). Importing 'react-plotly.js' directly would ask
 * for the full build, so go through this file instead. If a plot ever needs
 * another trace type, change the alias to a larger build (e.g.
 * plotly.js-cartesian-dist-min for heatmaps, contours and histograms).
 */
export default createPlotlyComponent(Plotly);
