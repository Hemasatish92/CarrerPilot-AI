import { useState } from "react";
import { generateReport } from "../services/report";

export function useReport() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function report(resumeId: string) {
        try {
            setLoading(true);
            setError("");
            return await generateReport(resumeId);
        } catch (err: any) {
            setError(err?.response?.data?.detail ?? "Report generation failed. Try again.");
            return null;
        } finally {
            setLoading(false);
        }
    }

    return { report, loading, error };
}
