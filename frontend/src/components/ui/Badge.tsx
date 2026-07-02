import { type ReactNode } from "react";

type Tone = "accent" | "cyan" | "success" | "danger" | "neutral";

const toneClasses: Record<Tone, string> = {
    accent: "bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)]/25",
    cyan: "bg-[var(--cyan-soft)] text-[var(--cyan)] border-[var(--cyan)]/25",
    success: "bg-[var(--success-soft)] text-[var(--success)] border-[var(--success)]/25",
    danger: "bg-[var(--danger-soft)] text-[var(--danger)] border-[var(--danger)]/25",
    neutral: "bg-[var(--bg-elevated-2)] text-[var(--text-dim)] border-[var(--border-strong)]",
};

export default function Badge({
    children,
    tone = "neutral",
    icon,
}: {
    children: ReactNode;
    tone?: Tone;
    icon?: ReactNode;
}) {
    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${toneClasses[tone]}`}
        >
            {icon}
            {children}
        </span>
    );
}
