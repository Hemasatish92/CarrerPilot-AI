import { Cpu, Check } from "lucide-react";

import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/ui/PageHeader";
import Card from "../components/ui/Card";
import { useSettings } from "../context/SettingsContext";
import { saveModel } from "../services/settings";

const models = [
    { value: "gemini", label: "Gemini", description: "Google's Gemini models via API." },
    { value: "ollama", label: "Ollama", description: "Locally hosted open models." },
    { value: "openai", label: "OpenAI", description: "GPT models via the OpenAI API." },
];

export default function Settings() {
    const { model, setModel } = useSettings();

    async function handleSelect(value: string) {
        setModel(value);
        await saveModel(value);
    }

    return (
        <MainLayout>
            <PageHeader eyebrow="Configuration" title="Settings" description="Choose which AI model powers your analysis." />

            <div className="max-w-xl space-y-3">
                {models.map(({ value, label, description }) => {
                    const active = model === value;
                    return (
                        <Card
                            key={value}
                            instrument={active}
                            className={`cursor-pointer transition ${
                                active ? "border-[var(--accent)]/50" : "hover:border-[var(--border-strong)]"
                            }`}
                            onClick={() => handleSelect(value)}
                        >
                            <div className="flex items-center gap-4">
                                <div
                                    className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl ${
                                        active
                                            ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                                            : "bg-[var(--bg-elevated-2)] text-[var(--text-dim)]"
                                    }`}
                                >
                                    <Cpu className="h-5 w-5" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-semibold text-[var(--text-h)]">{label}</p>
                                    <p className="text-xs text-[var(--text-dim)]">{description}</p>
                                </div>
                                {active && (
                                    <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)]">
                                        <Check className="h-3.5 w-3.5" />
                                    </div>
                                )}
                            </div>
                        </Card>
                    );
                })}
            </div>
        </MainLayout>
    );
}
