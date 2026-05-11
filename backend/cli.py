import argparse

from backend.dance_analyzer.analyzer import DEFAULT_REPORTS_DIR, DEFAULT_VIDEO_PATH, run_dance_analysis


def build_parser():
    parser = argparse.ArgumentParser(
        description="Analyze Bharatanatyam posture and mudra quality from a video."
    )
    parser.add_argument(
        "video",
        nargs="?",
        default=str(DEFAULT_VIDEO_PATH),
        help="Video path, relative to the repo root or absolute.",
    )
    parser.add_argument("--max-frames", type=int, default=None, help="Optional frame limit for quick preview runs.")
    parser.add_argument("--output-dir", default=str(DEFAULT_REPORTS_DIR), help="Directory where PDF reports are written.")
    parser.add_argument("--no-preview", action="store_true", help="Run without opening the OpenCV preview window.")
    return parser


def main():
    args = build_parser().parse_args()
    run_dance_analysis(args.video, args.max_frames, args.output_dir, not args.no_preview)
