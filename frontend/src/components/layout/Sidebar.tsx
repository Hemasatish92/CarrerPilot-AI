import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Upload as UploadIcon,
    FileSearch,
    MessageSquare,
    Target,
    FileText,
    History,
    Settings as SettingsIcon,
    User,
    Info,
    Radar,
    X,
} from "lucide-react";

const menu = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Upload", path: "/upload", icon: UploadIcon },
    { name: "Analysis", path: "/analysis", icon: FileSearch },
    { name: "AI Chat", path: "/chat", icon: MessageSquare },
    { name: "Job Match", path: "/job-match", icon: Target },
    { name: "Reports", path: "/reports", icon: FileText },
    { name: "History", path: "/history", icon: History },
];

const secondaryMenu = [
    { name: "Profile", path: "/profile", icon: User },
    { name: "Settings", path: "/settings", icon: SettingsIcon },
    { name: "About", path: "/about", icon: Info },
];

export default function Sidebar({
    open,
    onClose,
}: {
    open: boolean;
    onClose: () => void;
}) {
    const linkClasses = ({ isActive }: { isActive: boolean }) =>
        `group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
            isActive
                ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                : "text-[var(--text-dim)] hover:bg-[var(--bg-elevated-2)] hover:text-[var(--text-h)]"
        }`;

    return (
        <>
            {open && (
                <div
                    className="fixed inset-0 z-30 bg-black/60 lg:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-shrink-0 flex-col border-r border-[var(--border)] bg-[var(--bg-elevated)] transition-transform duration-200 lg:static lg:translate-x-0 ${
                    open ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-5">
                    <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                            <Radar className="h-4.5 w-4.5" />
                        </div>
                        <div>
                            <p
                                className="text-sm font-semibold leading-tight text-[var(--text-h)]"
                                style={{ fontFamily: "var(--font-display)" }}
                            >
                                CareerPilot
                            </p>
                            <p className="text-[10px] uppercase tracking-widest text-[var(--text-dim)]">
                                AI
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-1 text-[var(--text-dim)] hover:bg-[var(--bg-elevated-2)] lg:hidden"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <nav className="flex-1 space-y-1 overflow-y-auto px-3.5 py-5">
                    {menu.map(({ name, path, icon: Icon }) => (
                        <NavLink key={path} to={path} className={linkClasses} onClick={onClose}>
                            <Icon className="h-4.5 w-4.5" />
                            {name}
                        </NavLink>
                    ))}

                    <div className="my-4 border-t border-[var(--border)]" />

                    {secondaryMenu.map(({ name, path, icon: Icon }) => (
                        <NavLink key={path} to={path} className={linkClasses} onClick={onClose}>
                            <Icon className="h-4.5 w-4.5" />
                            {name}
                        </NavLink>
                    ))}
                </nav>

                <div className="border-t border-[var(--border)] px-5 py-4">
                    <p className="text-[11px] leading-relaxed text-[var(--text-dim)]">
                        Resume intelligence, calibrated by AI.
                    </p>
                </div>
            </aside>
        </>
    );
}
