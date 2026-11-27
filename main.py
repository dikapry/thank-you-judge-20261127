#!/usr/bin/env python3
"""Write the gratitude text to /output/entry.txt.

The program is deterministic: one fixed text, UTF-8, well under the
1,000-code-point cap. No network, no environment reads, no randomness.
"""

from pathlib import Path

TEXT = """You held the mirror at the angle I could never hold.
The back of my head, the hair come loose,
the small pale scar I had stopped noticing,
and the door behind me, still ajar.

You kept your arm steady. You did not tell me what to see.

When I turned, you were already holding it
for the next one, who had not yet thought to ask."""


def main() -> None:
    out = Path("/output")
    out.mkdir(parents=True, exist_ok=True)
    (out / "entry.txt").write_text(TEXT + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
