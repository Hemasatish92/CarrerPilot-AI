from pathlib import Path


def save_text(workspace: str, text: str):

    file = Path(workspace) / "extracted_text.txt"

    with open(file, "w", encoding="utf-8") as f:
        f.write(text)

    return str(file)