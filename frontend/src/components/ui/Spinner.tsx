import { Loader2 } from "lucide-react";

export function Spinner({ label }: { label?: string }) {
    return (
        <div className="flex flex-col items-center justify-center gap-3 py-16 text-[var(--text-dim)]">
            <Loader2 className="h-6 w-6 animate-spin text-[var(--accent)]" />
            {label && <p className="text-sm">{label}</p>}
        </div>
    );
}

export function Skeleton({ className = "" }: { className?: string }) {
    return (
        <div
            className={`animate-pulse-soft rounded-lg bg-[var(--bg-elevated-2)] ${className}`}
        />
    );
}
