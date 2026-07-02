import Card from "../ui/Card";
import { Sparkles } from "lucide-react";

type Props = {
    summary: string;
};

export default function SummaryCard({ summary }: Props) {
    return (
        <Card>
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-[var(--text-h)]">
                <Sparkles className="h-4 w-4 text-[var(--cyan)]" />
                AI Resume Summary
            </h2>

            {summary ? (
                <p className="text-sm leading-7 text-[var(--text)]">{summary}</p>
            ) : (
                <p className="text-sm text-[var(--text-dim)]">
                    Upload a resume to generate an AI summary.
                </p>
            )}
        </Card>
    );
}
