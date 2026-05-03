import { apiClient } from "../../../services/api.client";

export const loginUser = async (payload) => {
    const response = await apiClient.post('/api/v1/auth/login', payload);
    return response.data;
}