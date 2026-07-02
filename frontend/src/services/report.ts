import api from "../api/api";

export async function generateReport(
    resumeId: string
) {

    const response = await api.post(
        "/report/",
        {
            resume_id: resumeId,
        }
    );

    return response.data;

}