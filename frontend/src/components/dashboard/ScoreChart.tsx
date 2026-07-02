import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from "recharts";
import Card from "../ui/Card";

type Props = {
    analysis: any;
};

export default function ScoreChart({ analysis }: Props) {
    const data = [
        { name: "ATS", score: analysis?.ats_score ?? 0 },
        { name: "Technical", score: analysis?.technical_score ?? 0 },
        { name: "Projects", score: analysis?.project_score ?? 0 },
        { name: "Communication", score: analysis?.communication_score ?? 0 },
    ];

    return (
        <Card>
            <h2 className="mb-5 text-base font-semibold text-[var(--text-h)]">Score Breakdown</h2>

            <ResponsiveContainer width="100%" height={280}>
                <BarChart data={data} barSize={40}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                    <XAxis
                        dataKey="name"
                        stroke="var(--text-dim)"
                        tick={{ fill: "var(--text-dim)", fontSize: 12 }}
                        axisLine={{ stroke: "var(--border)" }}
                        tickLine={false}
                    />
                    <YAxis
                        stroke="var(--text-dim)"
                        tick={{ fill: "var(--text-dim)", fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                        domain={[0, 100]}
                    />
                    <Tooltip
                        cursor={{ fill: "var(--bg-elevated-2)" }}
                        contentStyle={{
                            background: "var(--bg-elevated-2)",
                            border: "1px solid var(--border-strong)",
                            borderRadius: 10,
                            color: "var(--text-h)",
                            fontSize: 13,
                        }}
                    />
                    <Bar dataKey="score" fill="var(--accent)" radius={[6, 6, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </Card>
    );
}
