# Unit Converter — CPRG-306 Assignment 1

A responsive static website that converts between metric and imperial units:

- Pounds (lb) ⇄ kilograms (kg)
- Miles (mi) ⇄ kilometres (km)
- Celsius (°C) ⇄ Fahrenheit (°F)

The navbar has three tabs — **Weight**, **Distance**, **Temperature** — each
with a form that converts a single value or a list of values, in either
direction.

## How it works

`js/converter.js` exposes a higher-order function `createConverter(fromUnit,
toUnit)` that returns an arrow conversion function. The returned function
accepts a single number or an array of numbers and returns the converted
result(s). `js/app.js` builds the forms and wires up the UI; styling is done
with [Tailwind CSS](https://tailwindcss.com/) via its browser CDN.

## Run locally

This project uses [devenv](https://devenv.sh/) for tooling:

```sh
devenv shell
serve
```

Then open <http://localhost:8000>. (Any static file server works — the site
has no build step.)

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which publishes the
site to GitHub Pages. The repository's **Settings → Pages → Source** must be
set to **GitHub Actions** (one-time setup).
