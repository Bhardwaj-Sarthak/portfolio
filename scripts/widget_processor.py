"""Generic Python data processor for portfolio widgets.

Input and output use JSON so this file can later be called by a build script,
API route, Hugging Face Space, or another Python service.

Example:
    python scripts/widget_processor.py --input scripts/example_input.json
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Any


def process_widget_data(payload: dict[str, Any]) -> dict[str, Any]:
    """Run your Python logic and return JSON-serializable widget data.

    Replace the example implementation below with model inference,
    data analysis, predictions, chart data, or other project logic.
    """

    user_input = payload.get("input")

    # Add your Python code here.
    result = {
        "message": "Replace this result with your Python output.",
        "received_input": user_input,
    }

    return {
        "success": True,
        "data": result,
        "error": None,
    }


def load_payload(input_path: Path | None) -> dict[str, Any]:
    """Load JSON from a file, or use a default payload when none is supplied."""

    if input_path is None:
        return {"input": "Example widget input"}

    with input_path.open("r", encoding="utf-8") as input_file:
        payload = json.load(input_file)

    if not isinstance(payload, dict):
        raise ValueError("Input JSON must contain an object at its root.")

    return payload


def save_result(result: dict[str, Any], output_path: Path | None) -> None:
    """Print JSON or save it where a Next.js widget can load it."""

    rendered = json.dumps(result, indent=2, ensure_ascii=False)

    if output_path is None:
        print(rendered)
        return

    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(f"{rendered}\n", encoding="utf-8")
    print(f"Widget data written to {output_path}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate JSON data for a portfolio widget.")
    parser.add_argument(
        "--input",
        type=Path,
        help="Optional path to a JSON input file.",
    )
    parser.add_argument(
        "--output",
        type=Path,
        help="Optional output path, for example public/data/widget-output.json.",
    )
    args = parser.parse_args()

    try:
        payload = load_payload(args.input)
        result = process_widget_data(payload)
    except (OSError, ValueError, TypeError, json.JSONDecodeError) as error:
        result = {
            "success": False,
            "data": None,
            "error": str(error),
        }

    save_result(result, args.output)


if __name__ == "__main__":
    main()
