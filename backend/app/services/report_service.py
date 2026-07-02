from pathlib import Path
import os

from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer

from app.services.analysis_service import AnalysisService
from app.services.job_match_service import JobMatchService


class ReportService:

    @staticmethod
    def generate(
        resume_id: str,
        job_description: str | None = None,
    ):

        analysis = AnalysisService.analyze(resume_id)

        job_match = None

        if job_description:
            job_match = JobMatchService.match(
                resume_id,
                job_description,
            )

        report_dir = Path("reports") / resume_id

        report_dir.mkdir(
            parents=True,
            exist_ok=True,
        )

        report_path = report_dir / "analysis_report.pdf"

        doc = SimpleDocTemplate(str(report_path))

        styles = getSampleStyleSheet()

        story = []

        story.append(
            Paragraph("<b>CareerPilot AI Report</b>", styles["Title"])
        )

        story.append(Spacer(1, 20))

        story.append(
            Paragraph(
                f"<b>Resume ID:</b> {resume_id}",
                styles["Normal"],
            )
        )

        story.append(Spacer(1, 20))

        story.append(
            Paragraph(
                "<b>Resume Analysis</b>",
                styles["Heading1"],
            )
        )

        for key, value in analysis.items():

            story.append(
                Paragraph(
                    f"<b>{key}</b>: {value}",
                    styles["BodyText"],
                )
            )

            story.append(Spacer(1, 8))

        if job_match:

            story.append(Spacer(1, 20))

            story.append(
                Paragraph(
                    "<b>Job Match</b>",
                    styles["Heading1"],
                )
            )

            for key, value in job_match.items():

                story.append(
                    Paragraph(
                        f"<b>{key}</b>: {value}",
                        styles["BodyText"],
                    )
                )

                story.append(Spacer(1, 8))

        doc.build(story)

        return {
            "report_path": str(report_path)
        }