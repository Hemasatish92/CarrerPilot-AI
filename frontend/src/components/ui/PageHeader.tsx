import { type ReactNode } from "react";

export default function PageHeader({
    eyebrow,
    title,
    description,
    actions,
}: {
    eyebrow?: string;
    title: string;
    description?: string;
    actions?: ReactNode;
}) {
    return (
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
                {eyebrow && (
                    <p className="mb-2 font-mono-tabular text-xs font-medium uppercase tracking-[0.15em] text-[var(--accent)]">
                        {eyebrow}
                    </p>
                )}
                <h1 className="text-3xl font-semibold text-[var(--text-h)] sm:text-4xl">
                    {title}
                </h1>
                {description && (
                    <p className="mt-2 max-w-xl text-sm text-[var(--text-dim)]">{description}</p>
                )}
            </div>
            {actions && <div className="flex flex-shrink-0 items-center gap-3">{actions}</div>}
        </div>
    );
}
