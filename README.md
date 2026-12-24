# Urban Asphalt Thermal-Battery Math

**Question:** How many kilowatt-hours of sunlight does 1 km² of black asphalt store and dump back into the city at night?

> Compares dark asphalt (albedo 0.08) vs. cool white coating (albedo 0.65) daily heat absorption per km² in electricity-equivalent MWh.

Part of the open-calculation Tier 3 series (`#349`, `Extreme earth & weird hydrology`). Parent scaffold: `IndiaEarthAtlas`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/urban-heat-island-night-asphalt-battery/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Ignores convective cooling, wind, and evapotranspiration from vegetated surfaces.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
