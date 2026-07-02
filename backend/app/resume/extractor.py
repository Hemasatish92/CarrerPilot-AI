from pathlib import Path

from app.resume.cleaner import TextCleaner
from app.resume.docx_parser import DOCXParser
from app.resume.pdf_parser import PDFParser


class ResumeExtractor:

    @staticmethod
    def extract(file_path: str):

        extension = Path(file_path).suffix.lower()

        if extension == ".pdf":
            text = PDFParser.extract_text(file_path)

        elif extension == ".docx":
            text = DOCXParser.extract_text(file_path)

        else:
            raise ValueError(f"Unsupported file type: {extension}")

        return TextCleaner.clean(text)