"""Build index.html from src.html by inlining the corgi animation.

Run from anywhere:  python tools/build.py
"""
from pathlib import Path

root = Path(__file__).resolve().parent.parent
src = (root / "src.html").read_text(encoding="utf-8")
corgi = (root / "corgi.json").read_text(encoding="utf-8")
assert src.count("__CORGI__") == 1, "src.html must contain the __CORGI__ placeholder exactly once"
# the owner's private plan if present (not in git), otherwise the placeholder plan
plan_file = root / "plan" / "personal.js"
if not plan_file.exists():
    plan_file = root / "plan" / "sample.js"
assert src.count("__PLAN__") == 1
src = src.replace("__PLAN__", plan_file.read_text(encoding="utf-8").strip())
(root / "index.html").write_text(src.replace("__CORGI__", corgi), encoding="utf-8")
print("Built", root / "index.html")
