import api from "../api/api";

export async function jobMatch(
    resumeId: string,
    jobDescription: string
) {

    const response = await api.post(
        "/job-match/",
        {
            resume_id: resumeId,
            job_description: jobDescription,
        }
    );

    return response.data;

}