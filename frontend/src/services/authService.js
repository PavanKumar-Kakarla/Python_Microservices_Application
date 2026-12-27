
import apiClient from "./apiClient";

// Register a new user
export const registerUser = async (userData) => {
    const response = await apiClient.post(
        "/gateway/auth/register",
        userData
    );

    return response.data;
};

// Login user
export const loginUser = async (credentials) => {
    const response = await apiClient.post(
        "/gateway/auth/login",
        credentials
    );

    return response.data;
};

// Get logged-in user details
export const getCurrentUser = async (accessToken) => {
    const response = await apiClient.get(
        "/gateway/auth/me",
        {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        }
    );

    return response.data;
};

// Refresh access token
export const refreshAccessToken = async (refreshToken) => {
    const response = await apiClient.post(
        "/gateway/auth/refresh",
        {
            refresh_token: refreshToken
        }
    );

    return response.data;
};

// Validate access token
export const validateToken = async (accessToken) => {
    const response = await apiClient.post(
        "/gateway/auth/validate-token",
        {
            access_token: accessToken
        }
    );

    return response.data;
};
