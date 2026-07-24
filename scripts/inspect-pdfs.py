from pathlib import Path

from pypdf import PdfReader


for path in sorted(Path("public/downloads").glob("*.pdf")):
    reader = PdfReader(str(path))
    first_page_text = reader.pages[0].extract_text() or ""
    print(
        f"{path.name}: {len(reader.pages)} pages | "
        f"first page characters={len(first_page_text)}"
    )
