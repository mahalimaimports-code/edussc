# Candidate Exam Portal

Next.js 14 (App Router) + TypeScript + TailwindCSS exam portal with secure roll-number flow and zoomable question viewer.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm start
```

## Data source

- Root data source: `student.json`
- App lookup file: `data/students.json` (mirrors the same records)

## Public image structure

Place candidate images at:

```text
/public/results/{rollnumber}/parta.png
/public/results/{rollnumber}/partb.png
/public/results/{rollnumber}/partc.png
/public/results/{rollnumber}/partd.png
```
