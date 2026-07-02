import { useNavigate } from "react-router-dom";
import Card from "../ui/Card";
import { MessageSquare, Target, FileDown, ArrowUpRight } from "lucide-react";

const actions = [
    {
        label: "Ask AI Chat",
        description: "Get answers about this resume",
        icon: MessageSquare,
        path: "/chat",
    },
    {
        label: "Match a Job",
        description: "Compare against a job description",
        icon: Target,
        path: "/job-match",
    },
    {
        label: "Download Report",
        description: "Export a full PDF analysis",
        icon: FileDown,
        path: "/reports",
    },
];

export default function QuickActions() {
    const navigate = useNavigate();

    return (
        <Card>
            <h2 className="mb-5 text-base font-semibold text-[var(--text-h)]">Quick Actions</h2>

            <div className="space-y-2.5">
                {actions.map(({ label, description, icon: Icon, path }) => (
                    <button
                        key={path}
                        onClick={() => navigate(path)}
                        className="group flex w-full items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-inset)] p-3.5 text-left transition hover:border-[var(--accent)]/50 hover:bg-[var(--bg-elevated-2)]"
                    >
                        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                            <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-[var(--text-h)]">{label}</p>
                            <p className="truncate text-xs text-[var(--text-dim)]">{description}</p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-[var(--text-dim)] transition group-hover:text-[var(--accent)]" />
                    </button>
                ))}
            </div>
        </Card>
    );
}
