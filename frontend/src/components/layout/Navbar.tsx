import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, LogOut, ChevronDown, FileCheck2 } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useResume } from "../../context/ResumeContext";
import Avatar from "../ui/Avatar";

export default function Navbar({ onMenuClick }: { onMenuClick: () => void }) {
    const navigate = useNavigate();
    const { user, setUser } = useAuth();
    const { resumeId } = useResume();
    const [menuOpen, setMenuOpen] = useState(false);

    function handleLogout() {
        localStorage.removeItem("token");
        setUser(null);
        navigate("/login");
    }

    return (
        <header className="flex h-16 flex-shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--bg-elevated)]/80 px-5 backdrop-blur-sm">
            <div className="flex items-center gap-3">
                <button
                    onClick={onMenuClick}
                    className="rounded-lg p-2 text-[var(--text-dim)] hover:bg-[var(--bg-elevated-2)] lg:hidden"
                >
                    <Menu className="h-5 w-5" />
                </button>

                {resumeId ? (
                    <div className="hidden items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-inset)] px-3 py-1.5 text-xs text-[var(--text-dim)] sm:flex">
                        <FileCheck2 className="h-3.5 w-3.5 text-[var(--success)]" />
                        Active resume linked
                    </div>
                ) : (
                    <p className="hidden text-sm text-[var(--text-dim)] sm:block">
                        No resume uploaded yet
                    </p>
                )}
            </div>

            <div className="relative">
                <button
                    onClick={() => setMenuOpen((v) => !v)}
                    className="flex items-center gap-2.5 rounded-full py-1 pl-1 pr-2.5 transition hover:bg-[var(--bg-elevated-2)]"
                >
                    <Avatar name={user?.name} size="sm" />
                    <span className="hidden text-sm font-medium text-[var(--text-h)] sm:block">
                        {user?.name ?? "Account"}
                    </span>
                    <ChevronDown className="h-3.5 w-3.5 text-[var(--text-dim)]" />
                </button>

                {menuOpen && (
                    <>
                        <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                        <div className="absolute right-0 top-12 z-20 w-48 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated-2)] py-1.5 shadow-[var(--shadow-pop)]">
                            <button
                                onClick={() => {
                                    setMenuOpen(false);
                                    navigate("/profile");
                                }}
                                className="w-full px-4 py-2.5 text-left text-sm text-[var(--text)] hover:bg-[var(--bg-elevated)]"
                            >
                                View profile
                            </button>
                            <button
                                onClick={handleLogout}
                                className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-[var(--danger)] hover:bg-[var(--bg-elevated)]"
                            >
                                <LogOut className="h-3.5 w-3.5" />
                                Log out
                            </button>
                        </div>
                    </>
                )}
            </div>
        </header>
    );
}
