import { authFetch } from './authFetch';

export const createApplication = async (propertyId) => {
    const response = await authFetch(`/application`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ propertyId }),
    });
    return response.json();
};

export const getMyApplications = async () => {
    const response = await authFetch(`/application/my-applications`);
    return response.json();
};

export const getOwnerApplications = async () => {
    const response = await authFetch(`/application/owner`);
    return response.json();
};

export const updateApplicationStatus = async (applicationId, status) => {
    const response = await authFetch(`/application/${applicationId}/status`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
    });
    return response;
};
