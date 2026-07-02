import Card from "../ui/Card";

type Props = {
    title: string;
    score: number;
};

function bandColor(score: number) {
    if (score >= 75) return { stroke: "#4ade80", text: "text-[#4ade80]" };
    if (score >= 50) return { stroke: "#ffb454", text: "text-[var(--accent)]" };
    return { stroke: "#f87171", text: "text-[var(--danger)]" };
}

export default function ScoreGauge({ title, score }: Props) {
    const clamped = Math.max(0, Math.min(100, score));
    const radius = 42;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference * (1 - clamped / 100);
    const { stroke, text } = bandColor(clamped);

    return (
        <Card className="flex flex-col items-center gap-4 text-center">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--text-dim)]">
                {title}
            </p>

            <div className="relative flex h-28 w-28 items-center justify-center">
                <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                    <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke="var(--bg-elevated-2)"
                        strokeWidth="7"
                    />
                    <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke={stroke}
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        style={{ transition: "stroke-dashoffset 0.8s ease" }}
                    />
                </svg>
                <div className="absolute flex flex-col items-center">
                    <span className={`font-mono-tabular text-2xl font-semibold ${text}`}>
                        {clamped}
                    </span>
                    <span className="text-[10px] text-[var(--text-dim)]">/ 100</span>
                </div>
            </div>
        </Card>
    );
}
