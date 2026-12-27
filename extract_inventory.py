from pathlib import Path
import json
from pypdf import PdfReader
from pptx import Presentation
from docx import Document


ROOT = Path(__file__).resolve().parent
OUTPUT = ROOT / "extracted"
OUTPUT.mkdir(exist_ok=True)


def read_pdf(path):
    reader = PdfReader(str(path))
    pages = []
    for index, page in enumerate(reader.pages, 1):
        pages.append({"number": index, "text": page.extract_text() or ""})
    return pages


def read_pptx(path):
    presentation = Presentation(str(path))
    slides = []
    for index, slide in enumerate(presentation.slides, 1):
        text_parts = []
        for shape in slide.shapes:
            if hasattr(shape, "text") and shape.text.strip():
                text_parts.append(shape.text.strip())
        slides.append({"number": index, "text": "\n".join(text_parts)})
    return slides


def read_docx(path):
    document = Document(str(path))
    paragraphs = []
    for index, paragraph in enumerate(document.paragraphs, 1):
        text = paragraph.text.strip()
        if text:
            paragraphs.append({"number": index, "text": text})
    tables = []
    for table_index, table in enumerate(document.tables, 1):
        rows = []
        for row in table.rows:
            rows.append([cell.text.strip() for cell in row.cells])
        tables.append({"number": table_index, "rows": rows})
    return {"paragraphs": paragraphs, "tables": tables}


def main():
    inventory = []
    for path in sorted(ROOT.rglob("*")):
        if not path.is_file() or path.suffix.lower() not in {".pdf", ".pptx", ".docx", ".jpeg", ".jpg", ".png"}:
            continue
        relative = path.relative_to(ROOT).as_posix()
        if relative.startswith(".venv/") or relative.startswith("extracted/"):
            continue
        item = {"path": relative, "extension": path.suffix.lower(), "status": "processed", "pages_or_slides": 0, "text_chars": 0, "error": None}
        try:
            if path.suffix.lower() == ".pdf":
                content = read_pdf(path)
                item["pages_or_slides"] = len(content)
                item["text_chars"] = sum(len(page["text"]) for page in content)
            elif path.suffix.lower() == ".pptx":
                content = read_pptx(path)
                item["pages_or_slides"] = len(content)
                item["text_chars"] = sum(len(slide["text"]) for slide in content)
            elif path.suffix.lower() == ".docx":
                content = read_docx(path)
                item["text_chars"] = sum(len(p["text"]) for p in content["paragraphs"]) + sum(
                    len(cell) for table in content["tables"] for row in table["rows"] for cell in row
                )
                item["pages_or_slides"] = len(content["tables"]) + len(content["paragraphs"])
            else:
                content = {"image": path.name}
                item["text_chars"] = 0
            if item["text_chars"] == 0 and path.suffix.lower() in {".pdf", ".pptx", ".docx"}:
                item["status"] = "needs_ocr"
            (OUTPUT / (relative.replace("/", "__").rsplit(".", 1)[0] + ".json")).write_text(
                json.dumps(content, ensure_ascii=False, indent=2), encoding="utf-8"
            )
        except Exception as exc:
            item["status"] = "error"
            item["error"] = f"{type(exc).__name__}: {exc}"
        inventory.append(item)
    (OUTPUT / "inventory.json").write_text(json.dumps(inventory, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps({"files": len(inventory), "inventory": str(OUTPUT / "inventory.json")}, indent=2))


if __name__ == "__main__":
    main()
