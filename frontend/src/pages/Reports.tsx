import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Download, AlertCircle } from "lucide-react";

import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/ui/PageHeader";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";

import { useResume } from "../context/ResumeContext";
import { useReport } from "../hooks/useReport";

const API_BASE = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";

export default function Reports() {
    const { resumeId } = useResume();
    const navigate = useNavigate();
    const { report, loading, error } = useReport();

    const [path, setPath] = useState("");

    async function generate() {
        const response = await report(resumeId);
        if (!response) return;
        setPath(response.data.report_path);
    }

    const downloadUrl = path ? `${API_BASE}/${path.replace(/\\/g, "/")}` : "";

    if (!resumeId) {
        return (
            <MainLayout>
                <PageHeader eyebrow="Export" title="Reports" />
                <EmptyState
                    icon={<FileText className="h-6 w-6" />}
                    title="No resume linked"
                    description="Upload a resume first to generate a downloadable PDF report."
                    action={<Button onClick={() => navigate("/upload")}>Upload a resume</Button>}
                />
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <PageHeader
                eyebrow="Export"
                title="Reports"
                description="Generate a PDF summary of your resume analysis."
            />

            <div className="mx-auto max-w-xl">
                <Card className="text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                        <FileText className="h-6 w-6" />
                    </div>
                    <h2 className="mt-4 text-base font-semibold text-[var(--text-h)]">
                        Analysis Report
                    </h2>
                    <p className="mt-1.5 text-sm text-[var(--text-dim)]">
                        A single PDF with your scores, strengths, and recommendations.
                    </p>

                    <Button className="mt-6" onClick={generate} loading={loading} fullWidth>
                        {path ? "Regenerate report" : "Generate report"}
                    </Button>

                    {error && (
                        <div className="mt-4 flex items-center gap-2 rounded-lg border border-[var(--danger)]/30 bg-[var(--danger-soft)] px-3.5 py-2.5 text-left text-sm text-[var(--danger)]">
                            <AlertCircle className="h-4 w-4 flex-shrink-0" />
                            {error}
                        </div>
                    )}

                    {downloadUrl && (
                        <a
                            href={downloadUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-inset)] px-4 py-3 text-sm font-medium text-[var(--text-h)] transition hover:border-[var(--accent)]/60"
                        >
                            <Download className="h-4 w-4 text-[var(--accent)]" />
                            Download PDF
                        </a>
                    )}
                </Card>
            </div>
        </MainLayout>
    );
}
