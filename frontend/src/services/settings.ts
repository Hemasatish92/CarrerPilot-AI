import api from "../api/api";

export async function saveModel(model: string) {

    const response = await api.post(
        "/settings/model",
        {
            model,
        }
    );

    return response.data;

}

export async function getModel() {

    const response = await api.get(
        "/settings/model"
    );

    return response.data;

}