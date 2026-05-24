# Sentinel App Consolidation

This folder is a cleaned, maintainable starting point built from the strongest Sentinel Ready prototypes.

## What changed

- Removed the opaque generated `contribution.usercontent.google.com` script.
- Removed the Tailwind CDN runtime dependency for this version.
- Moved repeated theme values into `styles.css` custom properties.
- Added accessible labels, real button behavior, `aria-current`, and a live status toast.
- Consolidated common UI patterns into reusable CSS classes: top bar, bottom nav, panels, metric cards, chips, wells, and charts.

Open `index.html` directly in a browser to review the first consolidated app shell.
