# Corporate Strategy Audit — Claude Code Guide

## Project
Capital Allocation Efficiency dashboard for evaluating CapEx/OpEx across business verticals using the BCG portfolio framework.

## Stack
- Vanilla HTML / CSS / ES Modules (no build step)
- Chart.js 4 via CDN for visualizations
- `src/index.html` — main dashboard entry point
- `src/styles/tokens.css` — design system tokens (colors, spacing, typography)
- `src/styles/base.css` — layout, typography utilities, responsive grid
- `src/styles/components.css` — all UI components (BEM naming)
- `src/js/data.js` — mock vertical data + financial calculation functions
- `src/js/charts.js` — Chart.js renderers (BCG scatter, allocation bar, ROI waterfall)
- `src/js/main.js` — bootstraps KPIs, table, recommendations, charts

## Design System
Always use CSS custom properties from `tokens.css`. Never hardcode colors, spacing, or font sizes.

**BCG quadrant colors:** `--color-star`, `--color-cash-cow`, `--color-question`, `--color-dog`

**Naming:** BEM — `.block__element--modifier`

## Slash Commands
| Command | Purpose |
|---|---|
| `/new-component` | Scaffold a new UI component |
| `/design-review` | Audit design consistency and a11y |
| `/add-chart` | Add a new Chart.js visualization |

## Development
Open `src/index.html` directly in a browser (ES modules require a local server for imports):

```bash
npx serve src
# or
python3 -m http.server 3000 -d src
```

## Key Functions (data.js)
- `roi(vertical)` — return on invested capital
- `allocationShare(vertical)` — % of total capital currently allocated
- `idealAllocationShare(vertical)` — ROI-weighted optimal share
- `allocationMismatch(vertical)` — delta between actual and ideal (positive = over-allocated)
