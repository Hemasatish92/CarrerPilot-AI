import { useState, useRef, type DragEvent } from "react";
import { useNavigate } from "react-router-dom";
import { UploadCloud, FileText, X, AlertCircle } from "lucide-react";

import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/ui/PageHeader";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

import { useResume } from "../context/ResumeContext";
import { useUpload } from "../hooks/useUpload";
import { useAnalysis } from "../hooks/useAnalysis";

const ACCEPTED = [".pdf", ".docx", ".jpg", ".jpeg", ".png"];

export default function Upload() {
    const [file, setFile] = useState<File | null>(null);
    const [dragActive, setDragActive] = useState(false);
    const [formError, setFormError] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    const navigate = useNavigate();
    const { setResumeId, setAnalysis } = useResume();

    const { upload, loading: uploadLoading, error: uploadError } = useUpload();
    const { analyze, loading: analysisLoading, error: analysisError } = useAnalysis();

    const busy = uploadLoading || analysisLoading;

    function pickFile(candidate: File | null) {
        if (!candidate) return;

        const ext = "." + candidate.name.split(".").pop()?.toLowerCase();
        if (!ACCEPTED.includes(ext)) {
            setFormError("Unsupported file type. Use PDF, DOCX, JPG, or PNG.");
            return;
        }

        setFormError("");
        setFile(candidate);
    }

    function handleDrop(e: DragEvent<HTMLDivElement>) {
        e.preventDefault();
        setDragActive(false);
        pickFile(e.dataTransfer.files?.[0] ?? null);
    }

    async function handleUpload() {
        if (!file) {
            setFormError("Select a resume first.");
            return;
        }

        const uploadResponse = await upload(file);
        if (!uploadResponse) return;

        const resumeId = uploadResponse.data.resume_id;

        const analysisResponse = await analyze(resumeId);
        if (!analysisResponse) return;

        setResumeId(resumeId);
        setAnalysis(analysisResponse.data);

        navigate("/dashboard");
    }

    return (
        <MainLayout>
            <PageHeader
                eyebrow="Step 01"
                title="Upload your resume"
                description="PDF, DOCX, JPG, or PNG — the engine extracts text and runs a full analysis."
            />

            <div className="mx-auto max-w-2xl">
                <Card
                    padding="none"
                    className={`cursor-pointer border-2 border-dashed p-10 text-center transition ${
                        dragActive
                            ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                            : "border-[var(--border-strong)]"
                    }`}
                    onClick={() => inputRef.current?.click()}
                    onDragOver={(e) => {
                        e.preventDefault();
                        setDragActive(true);
                    }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={handleDrop}
                >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                        <UploadCloud className="h-7 w-7" />
                    </div>

                    <h2 className="mt-4 text-lg font-semibold text-[var(--text-h)]">
                        Drag and drop, or click to browse
                    </h2>
                    <p className="mt-1.5 text-sm text-[var(--text-dim)]">
                        {ACCEPTED.map((e) => e.slice(1).toUpperCase()).join(" • ")}
                    </p>

                    <input
                        ref={inputRef}
                        hidden
                        type="file"
                        accept={ACCEPTED.join(",")}
                        onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
                    />
                </Card>

                {file && (
                    <Card className="mt-4 flex items-center justify-between" instrument={false}>
                        <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--cyan-soft)] text-[var(--cyan)]">
                                <FileText className="h-4.5 w-4.5" />
                            </div>
                            <div className="min-w-0">
                                <p className="truncate text-sm font-medium text-[var(--text-h)]">
                                    {file.name}
                                </p>
                                <p className="text-xs text-[var(--text-dim)]">
                                    {(file.size / 1024).toFixed(0)} KB
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={() => setFile(null)}
                            className="rounded-lg p-1.5 text-[var(--text-dim)] hover:bg-[var(--bg-elevated-2)] hover:text-[var(--text-h)]"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </Card>
                )}

                {(formError || uploadError || analysisError) && (
                    <div className="mt-4 flex items-center gap-2 rounded-lg border border-[var(--danger)]/30 bg-[var(--danger-soft)] px-3.5 py-2.5 text-sm text-[var(--danger)]">
                        <AlertCircle className="h-4 w-4 flex-shrink-0" />
                        {formError || uploadError || analysisError}
                    </div>
                )}

                <Button
                    size="lg"
                    className="mt-6"
                    onClick={handleUpload}
                    loading={busy}
                    icon={<UploadCloud className="h-4.5 w-4.5" />}
                >
                    {busy ? "Analyzing resume..." : "Upload and analyze"}
                </Button>
            </div>
        </MainLayout>
    );
}
