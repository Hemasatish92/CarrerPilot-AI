function initials(name?: string) {
    if (!name) return "?";
    const parts = name.trim().split(/\s+/);
    const first = parts[0]?.[0] ?? "";
    const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
    return (first + last).toUpperCase();
}

export default function Avatar({
    name,
    size = "md",
}: {
    name?: string;
    size?: "sm" | "md" | "lg";
}) {
    const sizeClasses = {
        sm: "h-8 w-8 text-xs",
        md: "h-10 w-10 text-sm",
        lg: "h-16 w-16 text-xl",
    }[size];

    return (
        <div
            className={`flex flex-shrink-0 items-center justify-center rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] font-display font-semibold text-[var(--accent)] ${sizeClasses}`}
            style={{ fontFamily: "var(--font-display)" }}
        >
            {initials(name)}
        </div>
    );
}
