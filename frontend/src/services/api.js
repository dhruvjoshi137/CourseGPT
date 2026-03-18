import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const roadmapService = {
    generateRoadmap: async (goal, skillLevel, language) => {
        try {
            const response = await api.post('/roadmap', {
                goal,
                skillLevel,
                language,
            });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to generate roadmap');
        }
    },

    getGoals: async () => {
        try {
            const response = await api.get('/goals');
            return response.data;
        } catch (error) {
            throw new Error('Failed to fetch goals');
        }
    },

    getSampleResponse: async () => {
        try {
            const response = await api.get('/sample');
            return response.data;
        } catch (error) {
            throw new Error('Failed to fetch sample response');
        }
    },
};

export default api;
