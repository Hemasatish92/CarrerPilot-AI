import { useNavigate } from "react-router-dom";
import {
    Radar,
    FileSearch,
    MessageSquare,
    Target,
    ArrowRight,
    UploadCloud,
    Gauge,
    TrendingUp,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const capabilities = [
    {
        icon: FileSearch,
        title: "Resume analysis",
        description:
            "Every resume is scored on ATS compatibility, technical depth, project strength, and communication.",
    },
    {
        icon: Target,
        title: "Job matching",
        description:
            "Paste a job description and see exactly which skills line up, and which ones are missing.",
    },
    {
        icon: MessageSquare,
        title: "AI resume chat",
        description:
            "Ask direct questions about your own resume and get answers grounded in what you actually wrote.",
    },
];

const steps = [
    { label: "Upload", description: "Drop in a PDF, DOCX, or image of your resume." },
    { label: "Calibrate", description: "The engine scores it against real hiring signals." },
    { label: "Improve", description: "Act on specific, ranked recommendations." },
];

export default function Home() {
    const navigate = useNavigate();
    const { user } = useAuth();

    function handlePrimaryCta() {
        navigate(user ? "/upload" : "/register");
    }

    return (
        <div className="min-h-screen bg-[var(--bg)]">
            {/* Nav */}
            <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
                <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Radar className="h-4.5 w-4.5" />
                    </div>
                    <span
                        className="text-lg font-semibold text-[var(--text-h)]"
                        style={{ fontFamily: "var(--font-display)" }}
                    >
                        CareerPilot AI
                    </span>
                </div>

                <nav className="flex items-center gap-3">
                    {user ? (
                        <Button size="sm" onClick={() => navigate("/dashboard")}>
                            Dashboard
                        </Button>
                    ) : (
                        <>
                            <Button variant="ghost" size="sm" onClick={() => navigate("/login")}>
                                Log in
                            </Button>
                            <Button size="sm" onClick={() => navigate("/register")}>
                                Get started
                            </Button>
                        </>
                    )}
                </nav>
            </header>

            {/* Hero */}
            <section className="mx-auto max-w-6xl px-6 pb-20 pt-12 sm:pt-20">
                <div className="max-w-2xl animate-fade-up">
                    <p className="mb-4 font-mono-tabular text-xs font-medium uppercase tracking-[0.15em] text-[var(--accent)]">
                        Resume intelligence, calibrated by AI
                    </p>
                    <h1 className="text-4xl font-semibold leading-tight text-[var(--text-h)] sm:text-6xl">
                        Read your resume the way a hiring engine does.
                    </h1>
                    <p className="mt-5 text-base text-[var(--text-dim)] sm:text-lg">
                        CareerPilot AI scores, explains, and improves your resume against real
                        job descriptions — with a chat interface that actually knows what's on
                        the page.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <Button size="lg" icon={<UploadCloud className="h-4.5 w-4.5" />} onClick={handlePrimaryCta}>
                            {user ? "Upload a resume" : "Analyze my resume"}
                        </Button>
                        <Button
                            variant="secondary"
                            size="lg"
                            icon={<ArrowRight className="h-4.5 w-4.5" />}
                            onClick={() => navigate("/about")}
                        >
                            How it works
                        </Button>
                    </div>
                </div>

                {/* Instrument strip */}
                <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {[
                        { icon: Gauge, label: "ATS score", value: "0–100" },
                        { icon: TrendingUp, label: "Job match", value: "Skill gap" },
                        { icon: FileSearch, label: "Report", value: "PDF export" },
                        { icon: MessageSquare, label: "AI chat", value: "Grounded" },
                    ].map(({ icon: Icon, label, value }) => (
                        <Card key={label} padding="sm" className="text-center">
                            <Icon className="mx-auto h-4.5 w-4.5 text-[var(--cyan)]" />
                            <p className="mt-2 font-mono-tabular text-sm font-semibold text-[var(--text-h)]">
                                {value}
                            </p>
                            <p className="text-[11px] text-[var(--text-dim)]">{label}</p>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Capabilities */}
            <section className="mx-auto max-w-6xl px-6 pb-20">
                <h2 className="text-2xl font-semibold text-[var(--text-h)]">
                    Three instruments, one panel
                </h2>
                <div className="mt-8 grid gap-5 md:grid-cols-3">
                    {capabilities.map(({ icon: Icon, title, description }) => (
                        <Card key={title}>
                            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                                <Icon className="h-5 w-5" />
                            </div>
                            <h3 className="text-base font-semibold text-[var(--text-h)]">{title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-[var(--text-dim)]">
                                {description}
                            </p>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Steps */}
            <section className="mx-auto max-w-6xl px-6 pb-24">
                <h2 className="text-2xl font-semibold text-[var(--text-h)]">Three steps, in order</h2>
                <div className="mt-8 grid gap-5 sm:grid-cols-3">
                    {steps.map(({ label, description }, index) => (
                        <div key={label} className="relative">
                            <p className="font-mono-tabular text-4xl font-semibold text-[var(--border-strong)]">
                                0{index + 1}
                            </p>
                            <h3 className="mt-2 text-base font-semibold text-[var(--text-h)]">{label}</h3>
                            <p className="mt-1.5 text-sm text-[var(--text-dim)]">{description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <footer className="border-t border-[var(--border)] px-6 py-8 text-center text-xs text-[var(--text-dim)]">
                Built with React, FastAPI, LangChain, ChromaDB, and Gemini.
            </footer>
        </div>
    );
}
