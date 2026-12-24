#!/usr/bin/env python3
"""Generate web/data/study.json for urban-heat-island-night-asphalt-battery."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "uhi-asphalt-v1",
  "surfaces": [
    {
      "id": "asphalt",
      "label": "Fresh black asphalt (α=0.08)",
      "albedo": 0.08
    },
    {
      "id": "concrete",
      "label": "Aged concrete / tile (α=0.28)",
      "albedo": 0.28
    },
    {
      "id": "grass",
      "label": "Irrigated grass / park (α=0.25)",
      "albedo": 0.25
    },
    {
      "id": "cool_pave",
      "label": "Cool-tinted road paint (α=0.45)",
      "albedo": 0.45
    },
    {
      "id": "cool_roof",
      "label": "Cool white roof coat (α=0.70)",
      "albedo": 0.7
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
