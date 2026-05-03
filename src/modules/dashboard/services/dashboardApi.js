import { apiClient } from "../../../services/api.client";

export const fetchAllRequests = async () => {
    const response = await apiClient.get('/api/v1/user/users/requests');
    console.log('requests', response.data);
    return response.data;
}