# MarineScience_CV — Raúl Acuña Ruiz

Interactive one-page CV: reef data, field science, EN/ES toggle.

## Live one-page

**https://palmerajoe.github.io/MarineScience_CV/**

QR in `CV/qr-MarineScience_CV.png` (and on the Reefscapers PDF) opens that URL directly.

## Repository

https://github.com/PalmeraJoe/MarineScience_CV

## Run locally

```bash
npm install
npm run dev
```

## GitHub Pages

The live site is a static export under `/MarineScience_CV`. API routes are not available on Pages, so the temporal mackerel chart reads bundled JSON from `src/data/tfm-temporal-chart.json`.

```bash
npm run build:pages
```

Serve the `out/` directory so `/MarineScience_CV/` maps to the export root.

## Documents

| File | Path on the live site |
|------|------------------------|
| CV (EN) | `/MarineScience_CV/documents/Raul_Acuna_CV.pdf` |
| Reefscapers CV (QR) | `/MarineScience_CV/documents/Raul_Acuna_Reefscapers.pdf` |
| Coral thesis | `/MarineScience_CV/documents/tfm2-memoria.pdf` |
| Fisheries thesis | `/MarineScience_CV/documents/tfm-pesquerias.pdf` |
