import { type InputHTMLAttributes, type ReactNode, forwardRef } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
    label?: string;
    error?: string;
    icon?: ReactNode;
};

const Input = forwardRef<HTMLInputElement, Props>(function Input(
    { label, error, icon, className = "", id, ...rest },
    ref
) {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

    return (
        <div className="space-y-1.5">
            {label && (
                <label
                    htmlFor={inputId}
                    className="block text-xs font-medium uppercase tracking-wide text-[var(--text-dim)]"
                >
                    {label}
                </label>
            )}

            <div className="relative">
                {icon && (
                    <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-dim)]">
                        {icon}
                    </div>
                )}

                <input
                    ref={ref}
                    id={inputId}
                    className={`w-full rounded-xl border bg-[var(--bg-inset)] px-3.5 py-2.5 text-sm text-[var(--text-h)] outline-none transition placeholder:text-[var(--text-dim)] focus:border-[var(--accent)] ${
                        error ? "border-[var(--danger)]" : "border-[var(--border-strong)]"
                    } ${icon ? "pl-10" : ""} ${className}`}
                    {...rest}
                />
            </div>

            {error && <p className="text-xs text-[var(--danger)]">{error}</p>}
        </div>
    );
});

export default Input;
