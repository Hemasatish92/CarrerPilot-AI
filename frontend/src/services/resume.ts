import api from "../api/api";

export async function listResumes() {
    const response = await api.get("/resumes/");
    return response.data;
}

export async function deleteResume(resumeId: string) {
    const response = await api.delete(`/resumes/${resumeId}`);
    return response.data;
}
