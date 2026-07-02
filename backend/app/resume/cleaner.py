import re


class TextCleaner:

    @staticmethod
    def clean(text: str) -> str:

        text = re.sub(r"\s+", " ", text)

        text = text.replace("\x00", "")

        text = text.strip()

        return text