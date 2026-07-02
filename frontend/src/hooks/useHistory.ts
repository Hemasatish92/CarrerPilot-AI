import { useCallback, useEffect, useState } from "react";
import { listResumes, deleteResume } from "../services/resume";

export type ResumeHistoryItem = {
    id: number;
    resume_id: string;
    filename: string;
    workspace: string;
    uploaded_at: string;
};

export function useHistory() {
    const [resumes, setResumes] = useState<ResumeHistoryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const refresh = useCallback(async () => {
        try {
            setLoading(true);
            setError("");
            const response = await listResumes();
            setResumes(response.data ?? []);
        } catch (err: any) {
            setError(err?.response?.data?.detail ?? "Failed to load resume history.");
        } finally {
            setLoading(false);
        }
    }, []);

    async function remove(resumeId: string) {
        await deleteResume(resumeId);
        setResumes((prev) => prev.filter((r) => r.resume_id !== resumeId));
    }

    useEffect(() => {
        refresh();
    }, [refresh]);

    return { resumes, loading, error, refresh, remove };
}
