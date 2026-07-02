import { useState } from "react";
import { uploadResume } from "../services/upload";

export function useUpload() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function upload(file: File) {
        try {
            setLoading(true);
            setError("");
            return await uploadResume(file);
        } catch (err: any) {
            setError(err?.response?.data?.detail ?? "Upload failed. Try again.");
            return null;
        } finally {
            setLoading(false);
        }
    }

    return { upload, loading, error };
}
