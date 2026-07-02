import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Target, AlertCircle } from "lucide-react";

import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/ui/PageHeader";
import Card from "../components/ui/Card";
import Textarea from "../components/ui/Textarea";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import ListCard from "../components/common/ListCard";
import ProgressCard from "../components/common/ProgressCard";

import { useResume } from "../context/ResumeContext";
import { useJobMatch } from "../hooks/useJobMatch";

export default function JobMatch() {
    const { resumeId } = useResume();
    const navigate = useNavigate();
    const { match, loading, error } = useJobMatch();

    const [jobDescription, setJobDescription] = useState("");
    const [result, setResult] = useState<any>(null);

    async function handleMatch() {
        if (!jobDescription.trim()) return;
        const response = await match(resumeId, jobDescription);
        if (!response) return;
        setResult(response.data);
    }

    if (!resumeId) {
        return (
            <MainLayout>
                <PageHeader eyebrow="Compare" title="Job Match" />
                <EmptyState
                    icon={<Target className="h-6 w-6" />}
                    title="No resume linked"
                    description="Upload a resume first, then paste a job description to compare against it."
                    action={<Button onClick={() => navigate("/upload")}>Upload a resume</Button>}
                />
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <PageHeader
                eyebrow="Compare"
                title="Job Match"
                description="Paste a job description to see how your resume lines up."
            />

            <Card>
                <Textarea
                    label="Job description"
                    rows={10}
                    placeholder="Paste the full job description here..."
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                />

                {error && (
                    <div className="mt-3 flex items-center gap-2 rounded-lg border border-[var(--danger)]/30 bg-[var(--danger-soft)] px-3.5 py-2.5 text-sm text-[var(--danger)]">
                        <AlertCircle className="h-4 w-4 flex-shrink-0" />
                        {error}
                    </div>
                )}

                <Button className="mt-5" onClick={handleMatch} loading={loading} icon={<Target className="h-4 w-4" />}>
                    Analyze match
                </Button>
            </Card>

            {result && (
                <div className="mt-6 space-y-5 animate-fade-up">
                    <ProgressCard title="Match Score" value={result.match_score} />

                    <div className="grid gap-5 lg:grid-cols-2">
                        <ListCard title="Matching Skills" items={result.matching_skills ?? []} />
                        <ListCard title="Missing Skills" items={result.missing_skills ?? []} />
                        <ListCard title="Resume Improvements" items={result.resume_improvements ?? []} />
                        <ListCard title="Interview Questions" items={result.interview_questions ?? []} />
                    </div>
                </div>
            )}
        </MainLayout>
    );
}
