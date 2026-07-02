import api from "../api/api";

export async function sendMessage(
    resumeId: string,
    question: string
) {

    const response = await api.post("/chat/", {
        resume_id: resumeId,
        question,
    });

    return response.data;

}