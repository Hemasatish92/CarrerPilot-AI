import { type HTMLAttributes, type ReactNode } from "react";

type Props = HTMLAttributes<HTMLDivElement> & {
    children: ReactNode;
    instrument?: boolean;
    padding?: "sm" | "md" | "lg" | "none";
};

const paddingClasses = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
};

export default function Card({
    children,
    instrument = true,
    padding = "md",
    className = "",
    ...rest
}: Props) {
    return (
        <div
            className={`rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] ${paddingClasses[padding]} ${instrument ? "instrument-card" : ""} ${className}`}
            style={{ boxShadow: "var(--shadow-card)" }}
            {...rest}
        >
            {children}
        </div>
    );
}
