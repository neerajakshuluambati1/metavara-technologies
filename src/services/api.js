const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';


async function apiRequest(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;

    const config = {
        headers: {
            ...options.headers,
        },
        ...options,
    };

    if (!(options.body instanceof FormData)) {
        config.headers['Content-Type'] = 'application/json';
    }

    try {
        const response = await fetch(url, config);

        const contentType = response.headers.get('content-type');
        if (contentType && !contentType.includes('application/json')) {
            if (response.ok) {
                return response;
            }
            throw new Error('Request failed');
        }

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || data.message || 'Request failed');
        }

        return data;
    } catch (error) {
        console.error('API Request Error:', error);
        throw error;
    }
}


const apiService = {
    getPositions: async () => {
        const response = await apiRequest('/applications/positions/');
        return response.results || response.positions || response;
    },

    getPosition: async (id) => {
        return apiRequest(`/applications/positions/${id}/`);
    },

    submitApplication: async (applicationData, resumeFile = null) => {
        const formData = new FormData();
        formData.append('name', applicationData.name);
        formData.append('email', applicationData.email);
        formData.append('phone', applicationData.phone);
        formData.append('position', applicationData.position);

        if (resumeFile) {
            formData.append('resume', resumeFile);
        }

        return apiRequest('/applications/submit/', {
            method: 'POST',
            body: formData,
        });
    },

    getApplications: async (token) => {
        const response = await apiRequest('/applications/list/', {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });
        return response.results || response.applications || response;
    },

    downloadResume: async (applicationId, token) => {
        const response = await apiRequest(`/applications/${applicationId}/resume/`, {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });
        return response.blob();
    },
};

export default apiService;
