import { useState } from "react";
import { sendMessage } from "../services/chat";

export function useChat() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function ask(resumeId: string, question: string) {
        try {
            setLoading(true);
            setError("");
            return await sendMessage(resumeId, question);
        } catch (err: any) {
            setError(err?.response?.data?.detail ?? "The assistant couldn't respond. Try again.");
            return null;
        } finally {
            setLoading(false);
        }
    }

    return { ask, loading, error };
}
