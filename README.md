# SIH Dance Intelligence

An AI/ML project for Bharatanatyam technique analysis. The backend uses MediaPipe, OpenCV, and rule-based scoring to evaluate pose alignment, mudra quality, and torso stability from dance videos. The frontend is a Vite React dashboard for presenting analysis commands, score snapshots, feedback, and generated reports.

## Project Structure

```text
.
├── backend/
│   ├── cli.py
│   └── dance_analyzer/
│       └── analyzer.py
├── image-style-converter/
│   └── src/
├── reports/
├── data/videos/
├── docs/
├── integrated_dance_analyzer.py
├── requirements.txt
└── README.md
```

## Backend Setup

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

Run a quick headless analysis:

```bash
python -m backend.cli "Videos/9QJjM8y89B8xes1.MP4" --max-frames 300 --no-preview
```

Run with the OpenCV preview window:

```bash
python -m backend.cli "Videos/9QJjM8y89B8xes1.MP4"
```

Generated PDF reports are written to `reports/`.

## Frontend Setup

```bash
cd image-style-converter
npm install
npm run dev
```

## GitHub Notes

Large local assets are intentionally ignored: virtual environments, `node_modules`, build output, generated PDFs, and raw videos. Keep demo videos outside Git or upload them through GitHub Releases, Google Drive, or a dataset link in the README.
