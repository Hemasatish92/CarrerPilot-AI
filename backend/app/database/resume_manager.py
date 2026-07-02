import json
from pathlib import Path


class ResumeManager:

    @staticmethod
    def save_metadata(workspace: str, metadata: dict):

        metadata_file = Path(workspace) / "metadata.json"

        with open(metadata_file, "w", encoding="utf-8") as f:
            json.dump(metadata, f, indent=4)

    @staticmethod
    def load_metadata(workspace: str):

        metadata_file = Path(workspace) / "metadata.json"

        with open(metadata_file, "r", encoding="utf-8") as f:
            return json.load(f)