# Architecture

## Backend

The backend entrypoint is `backend.cli`. It delegates to `backend.dance_analyzer.analyzer`, which owns video loading, MediaPipe landmark extraction, rule-based pose/mudra scoring, visualization, and PDF report generation.

The legacy `integrated_dance_analyzer.py` file remains as a compatibility wrapper, so older commands still work while the main code lives in the package structure.

## Frontend

`image-style-converter` is a Vite React app. It currently acts as a presentation dashboard for analysis configuration, score snapshots, feedback, and report history.

## Data Flow

1. A video is read from `Videos/` or another path supplied on the CLI.
2. MediaPipe extracts body and hand landmarks frame by frame.
3. Rule-based scoring estimates pose quality, mudra quality, and torso tilt.
4. Matplotlib renders score timelines.
5. ReportLab writes a PDF summary into `reports/`.

## Repository Hygiene

The repository ignores heavy/generated files so GitHub stays readable. Source code, docs, dependency manifests, and small placeholders are tracked; videos, generated reports, local environments, and installed packages are not.
