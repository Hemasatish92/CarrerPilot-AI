import { Mail, Calendar, Cpu } from "lucide-react";

import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/ui/PageHeader";
import Card from "../components/ui/Card";
import Avatar from "../components/ui/Avatar";
import Badge from "../components/ui/Badge";
import { Spinner } from "../components/ui/Spinner";

import { useAuth } from "../context/AuthContext";
import { useSettings } from "../context/SettingsContext";

function formatDate(value?: string) {
    if (!value) return "—";
    return new Date(value).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

export default function Profile() {
    const { user, loading } = useAuth();
    const { model } = useSettings();

    return (
        <MainLayout>
            <PageHeader eyebrow="Account" title="Profile" description="Your CareerPilot AI account details." />

            {loading ? (
                <Spinner label="Loading profile..." />
            ) : (
                <div className="max-w-2xl space-y-5">
                    <Card className="flex items-center gap-5">
                        <Avatar name={user?.name} size="lg" />
                        <div className="min-w-0">
                            <h2 className="truncate text-xl font-semibold text-[var(--text-h)]">
                                {user?.name ?? "Unnamed user"}
                            </h2>
                            <p className="truncate text-sm text-[var(--text-dim)]">{user?.email}</p>
                        </div>
                    </Card>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Card>
                            <div className="flex items-center gap-2 text-[var(--text-dim)]">
                                <Mail className="h-4 w-4" />
                                <p className="text-xs font-medium uppercase tracking-wide">Email</p>
                            </div>
                            <p className="mt-2 text-sm font-medium text-[var(--text-h)]">
                                {user?.email ?? "—"}
                            </p>
                        </Card>

                        <Card>
                            <div className="flex items-center gap-2 text-[var(--text-dim)]">
                                <Calendar className="h-4 w-4" />
                                <p className="text-xs font-medium uppercase tracking-wide">Member since</p>
                            </div>
                            <p className="mt-2 text-sm font-medium text-[var(--text-h)]">
                                {formatDate(user?.created_at)}
                            </p>
                        </Card>
                    </div>

                    <Card>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-[var(--text-dim)]">
                                <Cpu className="h-4 w-4" />
                                <p className="text-xs font-medium uppercase tracking-wide">Active AI model</p>
                            </div>
                            <Badge tone="accent">{model}</Badge>
                        </div>
                        <p className="mt-3 text-xs text-[var(--text-dim)]">
                            Change this anytime from Settings.
                        </p>
                    </Card>
                </div>
            )}
        </MainLayout>
    );
}
