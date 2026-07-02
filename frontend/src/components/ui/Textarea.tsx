import { type TextareaHTMLAttributes, forwardRef } from "react";

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & {
    label?: string;
};

const Textarea = forwardRef<HTMLTextAreaElement, Props>(function Textarea(
    { label, className = "", id, ...rest },
    ref
) {
    const areaId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

    return (
        <div className="space-y-1.5">
            {label && (
                <label
                    htmlFor={areaId}
                    className="block text-xs font-medium uppercase tracking-wide text-[var(--text-dim)]"
                >
                    {label}
                </label>
            )}

            <textarea
                ref={ref}
                id={areaId}
                className={`w-full resize-none rounded-xl border border-[var(--border-strong)] bg-[var(--bg-inset)] px-3.5 py-3 text-sm leading-relaxed text-[var(--text-h)] outline-none transition placeholder:text-[var(--text-dim)] focus:border-[var(--accent)] ${className}`}
                {...rest}
            />
        </div>
    );
});

export default Textarea;
