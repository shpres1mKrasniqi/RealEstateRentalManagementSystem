import { authFetch } from './authFetch';

export const createProperty = async (propertyData) => {
    // Check if propertyData is FormData (for file upload) or JSON
    const isFormData = propertyData instanceof FormData;

    const options = {
        method: "POST",
        body: isFormData ? propertyData : JSON.stringify(propertyData),
    };

    // If it's not FormData, set Content-Type to application/json
    // If it is FormData, let the browser set Content-Type (with boundary)
    if (!isFormData) {
        options.headers = { "Content-Type": "application/json" };
    }

    const response = await authFetch("/Property", options);

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to create property");
    }

    return response.json();
};

export const getAllProperties = async (ownerId = null, isActive = null) => {
    const params = new URLSearchParams();
    if (ownerId) params.append("ownerId", ownerId);
    if (isActive !== null) params.append("isActive", isActive);

    const response = await authFetch(`/Property?${params.toString()}`, {
        method: "GET",
    });

    if (!response.ok) {
        throw new Error("Failed to fetch properties");
    }

    return response.json();
};

export const getPropertyById = async (id) => {
    const response = await authFetch(`/Property/${id}`, {
        method: "GET",
    });

    if (!response.ok) {
        throw new Error("Failed to fetch property details");
    }

    return response.json();
};

export const updateProperty = async (id, propertyData) => {
    const isFormData = propertyData instanceof FormData;
    const options = {
        method: "PUT",
        body: isFormData ? propertyData : JSON.stringify(propertyData),
    };

    if (!isFormData) {
        options.headers = { "Content-Type": "application/json" };
    }

    const response = await authFetch(`/Property/${id}`, options);

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to update property");
    }

    return response.json();
};

export const deleteProperty = async (id) => {
    const response = await authFetch(`/Property/${id}`, {
        method: "DELETE",
    });

    if (!response.ok) {
        throw new Error("Failed to delete property");
    }

    return true;
};
