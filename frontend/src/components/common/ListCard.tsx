import Card from "../ui/Card";

type Props = {
    title: string;
    items: string[];
};

export default function ListCard({ title, items }: Props) {
    return (
        <Card>
            <h2 className="mb-4 text-base font-semibold text-[var(--text-h)]">{title}</h2>

            {items?.length ? (
                <ul className="space-y-2.5">
                    {items.map((item, index) => (
                        <li
                            key={index}
                            className="rounded-lg border border-[var(--border)] bg-[var(--bg-inset)] p-3 text-sm text-[var(--text)]"
                        >
                            {item}
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-sm text-[var(--text-dim)]">Nothing to show yet.</p>
            )}
        </Card>
    );
}
