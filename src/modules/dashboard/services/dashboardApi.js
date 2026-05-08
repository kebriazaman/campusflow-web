import { apiClient } from "../../../services/api.client";

export const fetchAllRequests = async () => {
    const response = await apiClient.get('/api/v1/user/requests');
    return response.data;
}

export const acceptSchoolRequest = async (id) => {
    const response = await apiClient.patch(`/api/v1/user/requests/${id}`, { action: "ACCEPTED"});
    return response.data;
}

export const rejectSchoolRequest = async (id) => {
    const response = await apiClient.patch(`/api/v1/user/requests/${id}`, { action: "REJECTED"});
    return response.data;
}