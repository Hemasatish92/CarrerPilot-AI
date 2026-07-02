import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { Loader2 } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant;
    size?: Size;
    loading?: boolean;
    icon?: ReactNode;
    fullWidth?: boolean;
};

const variantClasses: Record<Variant, string> = {
    primary:
        "bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-strong)] shadow-[0_0_0_1px_rgba(255,180,84,0.4)] disabled:opacity-50",
    secondary:
        "bg-[var(--bg-elevated-2)] text-[var(--text-h)] border border-[var(--border-strong)] hover:border-[var(--accent)]/60 hover:bg-[var(--bg-elevated)]",
    ghost:
        "bg-transparent text-[var(--text)] hover:bg-[var(--bg-elevated-2)] hover:text-[var(--text-h)]",
    danger:
        "bg-[var(--danger-soft)] text-[var(--danger)] border border-[var(--danger)]/30 hover:bg-[var(--danger)]/20",
};

const sizeClasses: Record<Size, string> = {
    sm: "text-xs px-3 py-1.5 gap-1.5 rounded-lg",
    md: "text-sm px-4 py-2.5 gap-2 rounded-xl",
    lg: "text-base px-6 py-3.5 gap-2.5 rounded-xl",
};

export default function Button({
    variant = "primary",
    size = "md",
    loading = false,
    icon,
    fullWidth = false,
    disabled,
    children,
    className = "",
    ...rest
}: Props) {
    return (
        <button
            disabled={disabled || loading}
            className={`inline-flex items-center justify-center font-medium transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.98] ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? "w-full" : ""} ${className}`}
            {...rest}
        >
            {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
                icon
            )}
            {children}
        </button>
    );
}
