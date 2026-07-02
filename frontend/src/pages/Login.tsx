import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Radar } from "lucide-react";

import { login } from "../services/auth";
import { useAuth } from "../context/AuthContext";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

export default function Login() {
    const navigate = useNavigate();
    const { setUser } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await login(email, password);
            localStorage.setItem("token", response.data.token);
            setUser(response.data.user);
            navigate("/dashboard");
        } catch (err: any) {
            setError(err?.response?.data?.detail ?? "Invalid email or password.");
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
                    <h1 className="text-2xl font-semibold text-[var(--text-h)]">Welcome back</h1>
                    <p className="mt-1.5 text-sm text-[var(--text-dim)]">
                        Log in to pick up where your resume left off.
                    </p>
                </div>

                <Card>
                    <form onSubmit={handleLogin} className="space-y-4">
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
                            placeholder="••••••••"
                            value={password}
                            icon={<Lock className="h-4 w-4" />}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        {error && (
                            <p className="rounded-lg border border-[var(--danger)]/30 bg-[var(--danger-soft)] px-3 py-2 text-sm text-[var(--danger)]">
                                {error}
                            </p>
                        )}

                        <Button type="submit" fullWidth loading={loading}>
                            Log in
                        </Button>
                    </form>
                </Card>

                <p className="mt-6 text-center text-sm text-[var(--text-dim)]">
                    Don't have an account?{" "}
                    <Link to="/register" className="font-medium text-[var(--accent)] hover:underline">
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
}
