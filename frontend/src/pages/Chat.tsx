import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, MessageSquare } from "lucide-react";

import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/ui/PageHeader";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";

import { useResume } from "../context/ResumeContext";
import { useChat } from "../hooks/useChat";
import { useNavigate } from "react-router-dom";

type Message = { role: "user" | "assistant"; content: string };

export default function Chat() {
    const { resumeId } = useResume();
    const navigate = useNavigate();
    const { ask, loading, error } = useChat();

    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState<Message[]>([]);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    }, [messages, loading]);

    async function handleSend() {
        if (!question.trim() || loading) return;

        const asked = question;
        setMessages((prev) => [...prev, { role: "user", content: asked }]);
        setQuestion("");

        const response = await ask(resumeId, asked);
        if (!response) return;

        setMessages((prev) => [...prev, { role: "assistant", content: response.data.answer }]);
    }

    if (!resumeId) {
        return (
            <MainLayout>
                <PageHeader eyebrow="Ask anything" title="AI Chat" />
                <EmptyState
                    icon={<MessageSquare className="h-6 w-6" />}
                    title="No resume linked"
                    description="Upload a resume so the assistant has something to answer questions about."
                    action={<Button onClick={() => navigate("/upload")}>Upload a resume</Button>}
                />
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <PageHeader eyebrow="Ask anything" title="AI Chat" description="Grounded answers about your resume." />

            <div className="mx-auto max-w-3xl">
                <Card padding="none" className="flex h-[560px] flex-col overflow-hidden">
                    <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-6">
                        {messages.length === 0 && (
                            <div className="flex h-full flex-col items-center justify-center text-center text-[var(--text-dim)]">
                                <Sparkles className="h-6 w-6 text-[var(--cyan)]" />
                                <p className="mt-3 text-sm">
                                    Ask about your strengths, gaps, or how to phrase a bullet point.
                                </p>
                            </div>
                        )}

                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                            >
                                <div
                                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                                        message.role === "user"
                                            ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                                            : "border border-[var(--border)] bg-[var(--bg-inset)] text-[var(--text)]"
                                    }`}
                                >
                                    <p className="whitespace-pre-wrap">{message.content}</p>
                                </div>
                            </div>
                        ))}

                        {loading && (
                            <div className="flex justify-start">
                                <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-inset)] px-4 py-3">
                                    <span className="flex gap-1">
                                        <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-[var(--text-dim)]" />
                                        <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-[var(--text-dim)] [animation-delay:0.15s]" />
                                        <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-[var(--text-dim)] [animation-delay:0.3s]" />
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>

                    {error && (
                        <p className="border-t border-[var(--border)] bg-[var(--danger-soft)] px-6 py-2 text-xs text-[var(--danger)]">
                            {error}
                        </p>
                    )}

                    <div className="flex items-center gap-3 border-t border-[var(--border)] p-4">
                        <div className="flex-1">
                            <Input
                                value={question}
                                placeholder="Ask about your resume..."
                                onChange={(e) => setQuestion(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                            />
                        </div>
                        <Button onClick={handleSend} disabled={loading} icon={<Send className="h-4 w-4" />}>
                            Send
                        </Button>
                    </div>
                </Card>
            </div>
        </MainLayout>
    );
}
