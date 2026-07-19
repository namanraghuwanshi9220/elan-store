import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || '/wp-json/elan/v1',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor injecting JWT automatically into outgoing headers
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('elan_auth_token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Interceptor catching 401 Unauthenticated signals to initiate session logout
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem('elan_auth_token');
            // Trigger automatic redirect to react signup/login boundary
            window.location.href = '/login?session_expired=1';
        }
        return Promise.reject(error);
    }
);

export default api;