import api from "../api/api";

export async function analyzeResume(
    resumeId: string
) {
    const response = await api.post(
        "/analyze",
        {
            resume_id: resumeId,
        }
    );

    return response.data;
}