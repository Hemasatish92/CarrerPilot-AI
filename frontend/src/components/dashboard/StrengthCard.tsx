import { type ReactNode } from "react";
import Card from "../ui/Card";
import { CheckCircle2 } from "lucide-react";

type Props = {
    title: string;
    items: string[];
    icon?: ReactNode;
    tone?: "accent" | "cyan" | "success" | "danger";
};

const dotClasses: Record<string, string> = {
    accent: "bg-[var(--accent)]",
    cyan: "bg-[var(--cyan)]",
    success: "bg-[var(--success)]",
    danger: "bg-[var(--danger)]",
};

export default function StrengthCard({ title, items, icon, tone = "accent" }: Props) {
    return (
        <Card>
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-[var(--text-h)]">
                {icon ?? <CheckCircle2 className="h-4 w-4 text-[var(--accent)]" />}
                {title}
            </h2>

            {items.length === 0 ? (
                <p className="text-sm text-[var(--text-dim)]">Nothing to show yet.</p>
            ) : (
                <ul className="space-y-2.5">
                    {items.map((item, index) => (
                        <li key={index} className="flex items-start gap-2.5 text-sm text-[var(--text)]">
                            <span
                                className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full ${dotClasses[tone]}`}
                            />
                            {item}
                        </li>
                    ))}
                </ul>
            )}
        </Card>
    );
}
