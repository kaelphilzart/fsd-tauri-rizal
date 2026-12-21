# FSD Monitor

Responsive Vue 3 + TypeScript starter UI for the FSD monitoring desktop app.
It uses Vue Router and Tauri; it does not require Laravel or Inertia. A
monitoring API can be configured from the Settings page.

## Development

```sh
npm install
npm run dev
```

To create a production build:

```sh
npm run build
```

## App structure

- `src/App.vue` contains the authenticated workspace shell, responsive sidebar,
  page header, and account actions.
- `src/views/` contains the sign-in, monitoring dashboard, settings, and about
  screens.
- `src/services/` contains the API and local-storage adapters.
- `src/components/monitoring/` contains the dashboard charts and metrics table.

The API base URL defaults to `http://127.0.0.1:8000` and can be changed or
tested in Settings. It is stored locally in the app.

To set the default API base URL in a production build, provide `VITE_API_URL`
when building (for example, `VITE_API_URL=http://178.248.73.67/api npm run tauri build`).
The value may be the server origin or end in `/api`. The Settings page can
override this default on each installed device.
