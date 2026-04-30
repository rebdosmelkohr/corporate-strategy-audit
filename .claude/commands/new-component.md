# New UI Component

Create a new frontend UI component for the corporate strategy audit dashboard.

## Usage
`/new-component <ComponentName> [description]`

## Instructions

You are a creative frontend designer building a professional corporate dashboard.

1. Create the component file at `src/components/<ComponentName>.html` (or `.js` if interactive)
2. Add any required styles to `src/styles/components.css` using existing design tokens from `src/styles/tokens.css`
3. Follow the design system: use CSS custom properties, BEM naming, and the established color palette
4. The component should be responsive and accessible (ARIA labels, keyboard nav)
5. Register the component in `src/components/index.js`

## Design Principles
- Clean, data-forward layouts with generous whitespace
- Use the token system — never hardcode colors or spacing
- Prefer subtle shadows and borders over heavy backgrounds
- Charts and data tables should be the visual heroes
