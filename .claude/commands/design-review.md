# Design Review

Review the current frontend implementation for design quality, consistency, and usability.

## Instructions

Perform a thorough design review of the frontend in `src/`:

1. **Token consistency** — Are all colors, spacing, and typography using CSS custom properties from `tokens.css`? Flag any hardcoded values.
2. **Component coherence** — Do components share visual language (border-radius, shadow depth, font scale)?
3. **Data hierarchy** — Are the most important KPIs (ROI, allocation mismatch) visually prominent?
4. **Responsive behavior** — Check breakpoints in `base.css` and flag any components that may break on mobile.
5. **Accessibility** — Check for sufficient color contrast, focus states, and ARIA attributes.
6. **BCG Matrix** — Verify the quadrant visualization clearly communicates Stars vs Legacy/Dogs classification.

Produce a prioritized list: Critical issues → Nice-to-have improvements.
