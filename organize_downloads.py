"""
Downloads Folder Organizer
--------------------------
Organizes files into theme folders based on keywords found in the filename
OR inside the file content (PDF, Word, Excel, PowerPoint, plain text).
Files with no matching theme go into 'Other'.
Within each theme, files are sorted by file type.

Usage:
    python organize_downloads.py           # dry run (preview only)
    python organize_downloads.py --run     # actually move files
    python organize_downloads.py --undo    # restore from last run

Dependencies:
    pip install -r requirements.txt
"""

import os
import shutil
import json
import argparse
from pathlib import Path
from datetime import datetime

# ── CONFIGURATION ──────────────────────────────────────────────────────────────

DOWNLOADS_FOLDER = Path.home() / "Downloads"

# Max file size to scan content (bytes) — skip large files to stay fast
MAX_CONTENT_SCAN_BYTES = 10 * 1024 * 1024  # 10 MB

# Map theme folder name → keywords (matched in filename AND file content)
THEMES = {
    "Strategy":  ["strategy", "strategic", "roadmap", "planning", "objectives", "okr", "kpi"],
    "Vision App": ["vision", "vision app", "vision_app", "visionapp", "product vision"],
    "Logistics": ["logistics", "supply chain", "shipment", "warehouse", "fulfillment", "freight", "inventory"],
    "GTM":       ["gtm", "go-to-market", "go_to_market", "launch plan", "market entry"],
    # Add more themes here, e.g.:
    # "Finance":  ["finance", "budget", "invoice", "receipt", "expense"],
    # "HR":       ["hr", "hiring", "onboarding", "resume", "payroll"],
}

# File type categories → extensions
FILE_TYPES = {
    "Documents":   [".pdf", ".doc", ".docx", ".txt", ".rtf", ".odt", ".ppt", ".pptx", ".xls", ".xlsx", ".csv"],
    "Images":      [".jpg", ".jpeg", ".png", ".gif", ".bmp", ".svg", ".webp", ".ico", ".tiff"],
    "Videos":      [".mp4", ".mov", ".avi", ".mkv", ".wmv", ".flv", ".webm"],
    "Music":       [".mp3", ".wav", ".aac", ".flac", ".ogg", ".m4a"],
    "Archives":    [".zip", ".rar", ".7z", ".tar", ".gz", ".bz2"],
    "Code":        [".py", ".js", ".ts", ".html", ".css", ".json", ".xml", ".yaml", ".yml", ".sh", ".bat", ".ps1"],
    "Executables": [".exe", ".msi", ".dmg", ".apk"],
}

BACKUP_LOG = DOWNLOADS_FOLDER / ".organizer_backup.json"

# ── CONTENT EXTRACTION ─────────────────────────────────────────────────────────

def _extract_pdf(path: Path) -> str:
    try:
        from pypdf import PdfReader
        reader = PdfReader(str(path))
        # Read first 5 pages only to keep it fast
        return " ".join(
            page.extract_text() or ""
            for page in reader.pages[:5]
        )
    except Exception:
        return ""


def _extract_docx(path: Path) -> str:
    try:
        from docx import Document
        doc = Document(str(path))
        return " ".join(p.text for p in doc.paragraphs)
    except Exception:
        return ""


def _extract_xlsx(path: Path) -> str:
    try:
        import openpyxl
        wb = openpyxl.load_workbook(str(path), read_only=True, data_only=True)
        texts = []
        for sheet in wb.worksheets:
            for row in sheet.iter_rows(values_only=True):
                texts.extend(str(cell) for cell in row if cell is not None)
        return " ".join(texts)
    except Exception:
        return ""


def _extract_pptx(path: Path) -> str:
    try:
        from pptx import Presentation
        prs = Presentation(str(path))
        texts = []
        for slide in prs.slides:
            for shape in slide.shapes:
                if shape.has_text_frame:
                    texts.append(shape.text_frame.text)
        return " ".join(texts)
    except Exception:
        return ""


def _extract_text(path: Path) -> str:
    try:
        return path.read_text(encoding="utf-8", errors="ignore")
    except Exception:
        return ""


CONTENT_EXTRACTORS = {
    ".pdf":  _extract_pdf,
    ".docx": _extract_docx,
    ".doc":  _extract_docx,
    ".xlsx": _extract_xlsx,
    ".xls":  _extract_xlsx,
    ".pptx": _extract_pptx,
    ".ppt":  _extract_pptx,
    ".txt":  _extract_text,
    ".csv":  _extract_text,
    ".md":   _extract_text,
    ".rtf":  _extract_text,
}


def extract_content(file: Path) -> str:
    if file.stat().st_size > MAX_CONTENT_SCAN_BYTES:
        return ""
    extractor = CONTENT_EXTRACTORS.get(file.suffix.lower())
    return extractor(file) if extractor else ""


# ── HELPERS ────────────────────────────────────────────────────────────────────

def get_file_type(file: Path) -> str:
    ext = file.suffix.lower()
    for category, extensions in FILE_TYPES.items():
        if ext in extensions:
            return category
    return "Misc"


def get_theme(file: Path, content: str) -> str:
    searchable = (file.stem + " " + content).lower()
    for theme, keywords in THEMES.items():
        if any(kw.lower() in searchable for kw in keywords):
            return theme
    return "Other"


def resolve_conflict(dest: Path) -> Path:
    if not dest.exists():
        return dest
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    return dest.with_stem(f"{dest.stem}_{timestamp}")


# ── CORE LOGIC ─────────────────────────────────────────────────────────────────

def collect_moves(folder: Path) -> list[dict]:
    moves = []
    files = [f for f in folder.iterdir() if f.is_file() and not f.name.startswith(".")]
    total = len(files)

    for i, file in enumerate(files, 1):
        print(f"  Scanning {i}/{total}: {file.name[:60]}", end="\r")
        content = extract_content(file)
        theme = get_theme(file, content)
        file_type = get_file_type(file)
        dest_dir = folder / theme / file_type
        dest = resolve_conflict(dest_dir / file.name)
        match_source = "content" if content and any(
            kw.lower() in content.lower() for kw in THEMES.get(theme, [])
        ) else "filename"
        moves.append({
            "src": str(file),
            "dest": str(dest),
            "match": match_source,
        })

    print(" " * 80, end="\r")  # clear progress line
    return moves


def print_preview(moves: list[dict], folder: Path):
    if not moves:
        print("No files to organize.")
        return

    grouped: dict[str, list] = {}
    for m in moves:
        theme = Path(m["dest"]).relative_to(folder).parts[0]
        grouped.setdefault(theme, []).append(m)

    print(f"\nPreview — {len(moves)} file(s) will be moved:\n")
    for theme, items in sorted(grouped.items()):
        print(f"  [{theme}]")
        for m in items:
            src_name = Path(m["src"]).name
            dest_rel = Path(m["dest"]).relative_to(folder)
            tag = f"  (matched via {m['match']})"
            print(f"    {src_name}  →  {dest_rel}{tag}")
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

    print("Scanning files (reading content for supported formats)...")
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
