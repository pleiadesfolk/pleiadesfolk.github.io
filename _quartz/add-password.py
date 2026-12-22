"""Adds the /notes/ password to every note before Quartz builds the site.

Used by .github/workflows/pages.yml on a throwaway copy of notes/, so the
password never ends up in the repo. It comes from the NOTES_PASSWORD
environment variable (the repo's NOTES_PASSWORD secret).

Usage: NOTES_PASSWORD=... python3 add-password.py <content folder>
"""

import json
import os
import sys
from pathlib import Path

password = os.environ.get("NOTES_PASSWORD", "")
if not password:
    sys.exit("NOTES_PASSWORD is not set")

# json.dumps gives a double-quoted string, which is also valid YAML.
field = "password: " + json.dumps(password)

count = 0
for path in Path(sys.argv[1]).rglob("*.md"):
    if ".obsidian" in path.parts or ".trash" in path.parts:
        continue
    text = path.read_text(encoding="utf-8")
    if text.startswith("---\n") and "\n---" in text[4:]:
        end = text.index("\n---", 4)
        front = text[4:end].split("\n")
        # A note's own password: field would clash; ours replaces it.
        front = [line for line in front if not line.startswith("password:")]
        text = "---\n" + "\n".join(front + [field]) + text[end:]
    else:
        text = "---\n" + field + "\n---\n\n" + text
    path.write_text(text, encoding="utf-8")
    count += 1

print(f"Password added to {count} notes")
