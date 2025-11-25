import { authFetch } from "./authFetch";

export const getAllOwners = async () => {
    const response = await authFetch("/Owner", {
        method: "GET",
    });

    if (!response.ok) {
        throw new Error("Failed to fetch owners");
    }

    return response.json();
};
