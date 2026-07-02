import { useState } from "react";
import { analyzeResume } from "../services/analysis";

export function useAnalysis() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function analyze(resumeId: string) {
        try {
            setLoading(true);
            setError("");
            return await analyzeResume(resumeId);
        } catch (err: any) {
            setError(err?.response?.data?.detail ?? "Analysis failed. Try again.");
            return null;
        } finally {
            setLoading(false);
        }
    }

    return { analyze, loading, error };
}
