# PulseCheck UI Prototype

Static HTML + Tailwind CSS prototype for the PulseCheck MVP.

## Pages
- `login.html` — sign in
- `register.html` — registration
- `index.html` — dashboard and charts
- `monitors.html` — monitor list, search and add-monitor modal
- `monitor-details.html` — monitor metrics, response chart and check history
- `incidents.html` — open and resolved incidents
- `status-pages.html` — status page management and create modal
- `public-status.html` — public status page
- `settings.html` — profile, Telegram and security settings

## Run
Open `login.html` or `index.html` in a browser. Tailwind CSS and Chart.js are loaded from CDNs, so internet access is required.

## Prototype limitations
This is a static UI prototype with sample data and demo-only interactions. Forms do not persist data. There is no Laravel API connection, real authentication, monitoring engine, queue processing or Telegram delivery.

## Laravel + Vue integration
Rebuild these screens as Vue 3 components, replace sample data with API responses, connect forms to Laravel endpoints, and add loading, empty and error states. Use a local Tailwind/Vite build in production. Enforce authorization and SSRF protection on the backend; frontend validation is not a security boundary.
