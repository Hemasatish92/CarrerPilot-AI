import { useNavigate } from "react-router-dom";
import { UploadCloud } from "lucide-react";

import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/ui/PageHeader";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";

import ScoreGauge from "../components/dashboard/ScoreGauge";
import ScoreChart from "../components/dashboard/ScoreChart";
import StrengthCard from "../components/dashboard/StrengthCard";
import SummaryCard from "../components/dashboard/SummaryCard";
import QuickActions from "../components/dashboard/QuickActions";

import { useResume } from "../context/ResumeContext";
import { AlertTriangle, ThumbsUp, ListChecks, Lightbulb } from "lucide-react";

export default function Dashboard() {
    const { analysis, resumeId } = useResume();
    const navigate = useNavigate();

    const hasAnalysis = resumeId && Object.keys(analysis ?? {}).length > 0;

    if (!hasAnalysis) {
        return (
            <MainLayout>
                <PageHeader eyebrow="Overview" title="Resume Dashboard" />
                <EmptyState
                    icon={<UploadCloud className="h-6 w-6" />}
                    title="No resume analyzed yet"
                    description="Upload a resume to see ATS, technical, project, and communication scores here."
                    action={<Button onClick={() => navigate("/upload")}>Upload a resume</Button>}
                />
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <PageHeader eyebrow="Overview" title="Resume Dashboard" description="AI resume analysis, at a glance." />

            <div className="space-y-6">
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                    <ScoreGauge title="ATS Score" score={analysis?.ats_score ?? 0} />
                    <ScoreGauge title="Technical" score={analysis?.technical_score ?? 0} />
                    <ScoreGauge title="Projects" score={analysis?.project_score ?? 0} />
                    <ScoreGauge title="Communication" score={analysis?.communication_score ?? 0} />
                </div>

                <ScoreChart analysis={analysis} />

                <div className="grid gap-5 lg:grid-cols-2">
                    <StrengthCard
                        title="Strengths"
                        items={analysis?.strengths ?? []}
                        icon={<ThumbsUp className="h-4 w-4 text-[var(--success)]" />}
                        tone="success"
                    />
                    <StrengthCard
                        title="Weaknesses"
                        items={analysis?.weaknesses ?? []}
                        icon={<AlertTriangle className="h-4 w-4 text-[var(--danger)]" />}
                        tone="danger"
                    />
                    <StrengthCard
                        title="Missing Skills"
                        items={analysis?.missing_skills ?? []}
                        icon={<ListChecks className="h-4 w-4 text-[var(--cyan)]" />}
                        tone="cyan"
                    />
                    <StrengthCard
                        title="Recommendations"
                        items={analysis?.suggestions ?? []}
                        icon={<Lightbulb className="h-4 w-4 text-[var(--accent)]" />}
                        tone="accent"
                    />
                </div>

                <div className="grid gap-5 lg:grid-cols-2">
                    <SummaryCard summary={analysis?.summary ?? ""} />
                    <QuickActions />
                </div>
            </div>
        </MainLayout>
    );
}
