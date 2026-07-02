import { useState } from "react";
import { jobMatch } from "../services/jobMatch";

export function useJobMatch() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function match(resumeId: string, jd: string) {
        try {
            setLoading(true);
            setError("");
            return await jobMatch(resumeId, jd);
        } catch (err: any) {
            setError(err?.response?.data?.detail ?? "Job match failed. Try again.");
            return null;
        } finally {
            setLoading(false);
        }
    }

    return { match, loading, error };
}
