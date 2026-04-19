"""
Downloads Folder Organizer
--------------------------
Organizes files into theme folders (e.g. GTM, Strategy) based on filename
keywords, then sorts by file type within each theme.
Files with no matching theme go into 'Other'.

Usage:
    python organize_downloads.py           # dry run (preview only)
    python organize_downloads.py --run     # actually move files
    python organize_downloads.py --undo    # restore from backup log
"""

import os
import shutil
import json
import argparse
from pathlib import Path
from datetime import datetime

# ── CONFIGURATION ──────────────────────────────────────────────────────────────

DOWNLOADS_FOLDER = Path.home() / "Downloads"

# Map theme folder name → keywords to match in filenames (case-insensitive)
THEMES = {
    "GTM":      ["gtm", "go-to-market", "go_to_market", "launch"],
    "Strategy": ["strategy", "strategic", "roadmap", "planning"],
    # Add more themes here, e.g.:
    # "Finance":  ["finance", "budget", "invoice", "receipt"],
    # "HR":       ["hr", "hiring", "onboarding", "resume"],
}

# File type categories → extensions
FILE_TYPES = {
    "Documents": [".pdf", ".doc", ".docx", ".txt", ".rtf", ".odt", ".ppt", ".pptx", ".xls", ".xlsx", ".csv"],
    "Images":    [".jpg", ".jpeg", ".png", ".gif", ".bmp", ".svg", ".webp", ".ico", ".tiff"],
    "Videos":    [".mp4", ".mov", ".avi", ".mkv", ".wmv", ".flv", ".webm"],
    "Music":     [".mp3", ".wav", ".aac", ".flac", ".ogg", ".m4a"],
    "Archives":  [".zip", ".rar", ".7z", ".tar", ".gz", ".bz2"],
    "Code":      [".py", ".js", ".ts", ".html", ".css", ".json", ".xml", ".yaml", ".yml", ".sh", ".bat", ".ps1"],
    "Executables": [".exe", ".msi", ".dmg", ".apk"],
}

BACKUP_LOG = DOWNLOADS_FOLDER / ".organizer_backup.json"

# ── HELPERS ────────────────────────────────────────────────────────────────────

def get_file_type(file: Path) -> str:
    ext = file.suffix.lower()
    for category, extensions in FILE_TYPES.items():
        if ext in extensions:
            return category
    return "Misc"


def get_theme(file: Path) -> str:
    name_lower = file.stem.lower()
    for theme, keywords in THEMES.items():
        if any(kw in name_lower for kw in keywords):
            return theme
    return "Other"


def resolve_conflict(dest: Path) -> Path:
    """Append a timestamp if destination file already exists."""
    if not dest.exists():
        return dest
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    return dest.with_stem(f"{dest.stem}_{timestamp}")


# ── CORE LOGIC ─────────────────────────────────────────────────────────────────

def collect_moves(folder: Path) -> list[dict]:
    moves = []
    for file in folder.iterdir():
        if not file.is_file() or file.name.startswith("."):
            continue
        theme = get_theme(file)
        file_type = get_file_type(file)
        dest_dir = folder / theme / file_type
        dest = resolve_conflict(dest_dir / file.name)
        moves.append({"src": str(file), "dest": str(dest)})
    return moves


def print_preview(moves: list[dict], folder: Path):
    if not moves:
        print("No files to organize.")
        return

    grouped: dict[str, list] = {}
    for m in moves:
        rel = str(Path(m["dest"]).relative_to(folder))
        theme = rel.split(os.sep)[0]
        grouped.setdefault(theme, []).append(m)

    print(f"\nPreview — {len(moves)} file(s) will be moved:\n")
    for theme, items in sorted(grouped.items()):
        print(f"  [{theme}]")
        for m in items:
            src_name = Path(m["src"]).name
            dest_rel = Path(m["dest"]).relative_to(folder)
            print(f"    {src_name}  →  {dest_rel}")
    print()


def execute_moves(moves: list[dict]):
    backup = []
    for m in moves:
        src, dest = Path(m["src"]), Path(m["dest"])
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.move(str(src), str(dest))
        backup.append({"src": str(dest), "dest": str(src)})  # reversed for undo
        print(f"  Moved: {src.name}  →  {Path(dest).relative_to(DOWNLOADS_FOLDER)}")

    with open(BACKUP_LOG, "w") as f:
        json.dump(backup, f, indent=2)

    print(f"\nDone. {len(moves)} file(s) organized.")
    print(f"Undo log saved to: {BACKUP_LOG}")


def undo_moves():
    if not BACKUP_LOG.exists():
        print("No backup log found. Nothing to undo.")
        return

    with open(BACKUP_LOG) as f:
        backup = json.load(f)

    if not backup:
        print("Backup log is empty.")
        return

    print(f"Restoring {len(backup)} file(s)...\n")
    for m in backup:
        src, dest = Path(m["src"]), Path(m["dest"])
        if src.exists():
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(src), str(dest))
            print(f"  Restored: {src.name}  →  {dest}")
        else:
            print(f"  Skipped (not found): {src}")

    BACKUP_LOG.unlink()
    print("\nUndo complete.")


# ── ENTRY POINT ────────────────────────────────────────────────────────────────

def main():
    parser = argparse.ArgumentParser(description="Organize your Downloads folder.")
    group = parser.add_mutually_exclusive_group()
    group.add_argument("--run",  action="store_true", help="Move files (default is dry run)")
    group.add_argument("--undo", action="store_true", help="Restore files from last run")
    args = parser.parse_args()

    print(f"Downloads folder: {DOWNLOADS_FOLDER}\n")

    if args.undo:
        undo_moves()
        return

    moves = collect_moves(DOWNLOADS_FOLDER)
    print_preview(moves, DOWNLOADS_FOLDER)

    if not args.run:
        print("This is a DRY RUN. Use --run to actually move files.")
        return

    confirm = input("Proceed? [y/N]: ").strip().lower()
    if confirm != "y":
        print("Aborted.")
        return

    execute_moves(moves)


if __name__ == "__main__":
    main()
