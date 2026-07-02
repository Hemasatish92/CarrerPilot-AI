import { type ReactNode } from "react";

export default function EmptyState({
    icon,
    title,
    description,
    action,
}: {
    icon?: ReactNode;
    title: string;
    description?: string;
    action?: ReactNode;
}) {
    return (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-inset)]/50 px-8 py-16 text-center">
            {icon && (
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--bg-elevated-2)] text-[var(--accent)]">
                    {icon}
                </div>
            )}
            <h3 className="text-lg font-semibold text-[var(--text-h)]">{title}</h3>
            {description && (
                <p className="mt-1.5 max-w-sm text-sm text-[var(--text-dim)]">{description}</p>
            )}
            {action && <div className="mt-6">{action}</div>}
        </div>
    );
}
