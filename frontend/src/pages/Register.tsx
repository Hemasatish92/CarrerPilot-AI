import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, Radar } from "lucide-react";

import { register } from "../services/auth";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

export default function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleRegister(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await register(name, email, password);
            navigate("/login");
        } catch (err: any) {
            setError(err?.response?.data?.detail ?? "Registration failed. Try a different email.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] px-6">
            <div className="w-full max-w-md animate-fade-up">
                <div className="mb-8 flex flex-col items-center text-center">
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Radar className="h-5 w-5" />
                    </div>
                    <h1 className="text-2xl font-semibold text-[var(--text-h)]">Create your account</h1>
                    <p className="mt-1.5 text-sm text-[var(--text-dim)]">
                        Start scoring and improving your resume in minutes.
                    </p>
                </div>

                <Card>
                    <form onSubmit={handleRegister} className="space-y-4">
                        <Input
                            label="Name"
                            placeholder="Your full name"
                            value={name}
                            icon={<User className="h-4 w-4" />}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />

                        <Input
                            label="Email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            icon={<Mail className="h-4 w-4" />}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <Input
                            label="Password"
                            type="password"
                            placeholder="At least 8 characters"
                            value={password}
                            icon={<Lock className="h-4 w-4" />}
                            onChange={(e) => setPassword(e.target.value)}
                            minLength={8}
                            required
                        />

                        {error && (
                            <p className="rounded-lg border border-[var(--danger)]/30 bg-[var(--danger-soft)] px-3 py-2 text-sm text-[var(--danger)]">
                                {error}
                            </p>
                        )}

                        <Button type="submit" fullWidth loading={loading}>
                            Create account
                        </Button>
                    </form>
                </Card>

                <p className="mt-6 text-center text-sm text-[var(--text-dim)]">
                    Already have an account?{" "}
                    <Link to="/login" className="font-medium text-[var(--accent)] hover:underline">
                        Log in
                    </Link>
                </p>
            </div>
        </div>
    );
}
