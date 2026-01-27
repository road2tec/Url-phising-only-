import axios from 'axios';

const baseURL = 'http://localhost:8080';

export const analyzeUrl = async (url) => {
    const response = await axios.post(`${baseURL}/api/analyze-url`, { url });
    return response.data;
};

export const analyzeEmail = async (email_text) => {
    const response = await axios.post(`${baseURL}/api/analyze-email`, { email_text });
    return response.data;
};

export const getDashboardStats = async () => {
    const response = await axios.get(`${baseURL}/api/dashboard`);
    return response.data;
};
