import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { History as HistoryIcon, FileText, Trash2, Eye, AlertCircle } from "lucide-react";

import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/ui/PageHeader";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import { Skeleton } from "../components/ui/Spinner";

import { useHistory } from "../hooks/useHistory";
import { useResume } from "../context/ResumeContext";
import { useAnalysis } from "../hooks/useAnalysis";

function formatDate(value: string) {
    return new Date(value).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}

export default function History() {
    const { resumes, loading, error, remove } = useHistory();
    const { setResumeId, setAnalysis } = useResume();
    const { analyze, loading: viewing } = useAnalysis();
    const navigate = useNavigate();

    const [pendingDelete, setPendingDelete] = useState<string | null>(null);
    const [activeId, setActiveId] = useState<string | null>(null);

    async function handleView(resumeId: string) {
        setActiveId(resumeId);
        const response = await analyze(resumeId);
        setActiveId(null);
        if (!response) return;

        setResumeId(resumeId);
        setAnalysis(response.data);
        navigate("/dashboard");
    }

    async function handleDelete(resumeId: string) {
        await remove(resumeId);
        setPendingDelete(null);
    }

    return (
        <MainLayout>
            <PageHeader
                eyebrow="Archive"
                title="Resume History"
                description="Every resume you've uploaded, with quick access back to its analysis."
            />

            {loading ? (
                <div className="space-y-3">
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                </div>
            ) : error ? (
                <div className="flex items-center gap-2 rounded-lg border border-[var(--danger)]/30 bg-[var(--danger-soft)] px-4 py-3 text-sm text-[var(--danger)]">
                    <AlertCircle className="h-4 w-4 flex-shrink-0" />
                    {error}
                </div>
            ) : resumes.length === 0 ? (
                <EmptyState
                    icon={<HistoryIcon className="h-6 w-6" />}
                    title="No resumes uploaded yet"
                    description="Once you upload a resume, it will show up here for quick re-analysis."
                    action={<Button onClick={() => navigate("/upload")}>Upload a resume</Button>}
                />
            ) : (
                <div className="space-y-3">
                    {resumes.map((resume) => (
                        <Card
                            key={resume.resume_id}
                            className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
                            instrument={false}
                        >
                            <div className="flex min-w-0 items-center gap-3.5">
                                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[var(--cyan-soft)] text-[var(--cyan)]">
                                    <FileText className="h-5 w-5" />
                                </div>
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium text-[var(--text-h)]">
                                        {resume.filename}
                                    </p>
                                    <p className="text-xs text-[var(--text-dim)]">
                                        Uploaded {formatDate(resume.uploaded_at)}
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-shrink-0 items-center gap-2">
                                {pendingDelete === resume.resume_id ? (
                                    <>
                                        <span className="text-xs text-[var(--text-dim)]">Delete this resume?</span>
                                        <Button size="sm" variant="danger" onClick={() => handleDelete(resume.resume_id)}>
                                            Confirm
                                        </Button>
                                        <Button size="sm" variant="ghost" onClick={() => setPendingDelete(null)}>
                                            Cancel
                                        </Button>
                                    </>
                                ) : (
                                    <>
                                        <Button
                                            size="sm"
                                            variant="secondary"
                                            icon={<Eye className="h-3.5 w-3.5" />}
                                            loading={viewing && activeId === resume.resume_id}
                                            onClick={() => handleView(resume.resume_id)}
                                        >
                                            View
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            icon={<Trash2 className="h-3.5 w-3.5" />}
                                            onClick={() => setPendingDelete(resume.resume_id)}
                                        >
                                            Delete
                                        </Button>
                                    </>
                                )}
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </MainLayout>
    );
}
