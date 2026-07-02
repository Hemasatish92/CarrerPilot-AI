import { Radar, FileSearch, MessageSquare, Target, FileText } from "lucide-react";

import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/ui/PageHeader";
import Card from "../components/ui/Card";

const stack = [
    { label: "Frontend", value: "React + Vite + TypeScript" },
    { label: "Backend", value: "FastAPI" },
    { label: "Retrieval", value: "LangChain + ChromaDB" },
    { label: "Models", value: "Gemini, OpenAI, Ollama" },
];

const modules = [
    { icon: FileSearch, label: "Resume Analysis", description: "ATS, technical, project, and communication scoring." },
    { icon: Target, label: "Job Match", description: "Skill-gap comparison against a pasted job description." },
    { icon: MessageSquare, label: "AI Chat", description: "Retrieval-grounded Q&A over your own resume." },
    { icon: FileText, label: "Reports", description: "Exportable PDF summary of the full analysis." },
];

export default function About() {
    return (
        <MainLayout>
            <PageHeader eyebrow="About" title="About CareerPilot AI" />

            <Card className="mb-6 flex items-start gap-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Radar className="h-5.5 w-5.5" />
                </div>
                <p className="text-sm leading-relaxed text-[var(--text)]">
                    CareerPilot AI is an AI-powered career assistant that reads your resume the
                    way a hiring pipeline does — scoring it, explaining the gaps, and answering
                    direct questions grounded in what's actually on the page.
                </p>
            </Card>

            <h2 className="mb-4 text-lg font-semibold text-[var(--text-h)]">Modules</h2>
            <div className="mb-8 grid gap-4 sm:grid-cols-2">
                {modules.map(({ icon: Icon, label, description }) => (
                    <Card key={label} className="flex items-start gap-3.5">
                        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--cyan-soft)] text-[var(--cyan)]">
                            <Icon className="h-4.5 w-4.5" />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-[var(--text-h)]">{label}</p>
                            <p className="mt-1 text-xs text-[var(--text-dim)]">{description}</p>
                        </div>
                    </Card>
                ))}
            </div>

            <h2 className="mb-4 text-lg font-semibold text-[var(--text-h)]">Built with</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {stack.map(({ label, value }) => (
                    <Card key={label} padding="sm" instrument={false}>
                        <p className="text-[11px] uppercase tracking-wide text-[var(--text-dim)]">{label}</p>
                        <p className="mt-1 text-sm font-medium text-[var(--text-h)]">{value}</p>
                    </Card>
                ))}
            </div>
        </MainLayout>
    );
}
