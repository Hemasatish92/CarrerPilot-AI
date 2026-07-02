import Card from "../ui/Card";

type Props = {
    title: string;
    value: number;
};

export default function ProgressCard({ title, value }: Props) {
    const clamped = Math.max(0, Math.min(100, value ?? 0));

    return (
        <Card>
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-medium text-[var(--text-dim)]">{title}</h2>
                <p className="font-mono-tabular text-2xl font-semibold text-[var(--accent)]">
                    {clamped}%
                </p>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--bg-elevated-2)]">
                <div
                    className="h-2 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--cyan)] transition-all duration-700"
                    style={{ width: `${clamped}%` }}
                />
            </div>
        </Card>
    );
}
