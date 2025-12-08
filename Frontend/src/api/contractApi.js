import { authFetch } from './authFetch';

export const getMyContracts = async () => {
    // Uses the unified endpoint which checks user role (owner/client)
    const response = await authFetch(`/Contract/my-contracts`);
    if (!response.ok) {
        throw new Error('Failed to fetch contracts');
    }
    return response.json();
};

export const getClientContracts = async () => {
    const response = await authFetch(`/Contract/my-contracts`);
    if (!response.ok) {
        throw new Error('Failed to fetch contracts');
    }
    return response.json();
}
