# Add Chart

Add a new data visualization chart to the dashboard.

## Usage
`/add-chart <chart-type> <data-description>`

Supported chart types: `bcg-matrix`, `bar`, `scatter`, `waterfall`, `heatmap`

## Instructions

1. Add the chart container to the appropriate section in `src/index.html`
2. Implement the chart in `src/js/charts/<chart-type>.js` using Chart.js (already included via CDN)
3. Style the chart wrapper in `src/styles/components.css` — use `.chart-card` base class
4. Use only token colors: `--color-star`, `--color-dog`, `--color-cash-cow`, `--color-question` for BCG quadrants
5. Ensure chart has a title, legend, and axis labels
6. Wire up to the mock data in `src/js/data.js`

## BCG Matrix Specific
For `bcg-matrix`: plot Relative Market Share (x-axis) vs Revenue Growth Rate (y-axis). Bubble size = capital allocated. Use quadrant background shading.
