import { authFetch } from './authFetch';

export const createPaymentRequest = async (paymentData) => {
    const response = await authFetch(`/Payment`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(paymentData),
    });
    if (!response.ok) {
        let errorMessage = 'Payment request failed';
        try {
            const errorText = await response.text();
            try {
                const errorData = JSON.parse(errorText);
                errorMessage = errorData.message || errorMessage;
            } catch {
                errorMessage = errorText || errorMessage;
            }
        } catch (e) {
            console.error("Error parsing error response:", e);
        }
        throw new Error(errorMessage);
    }
    return response.json();
};

export const payPayment = async (paymentId) => {
    const response = await authFetch(`/Payment/${paymentId}/pay`, {
        method: 'PUT',
    });
    if (!response || !response.ok) {
        throw new Error('Failed to process payment');
    }
    return response.json();
};

export const getPaymentsByContract = async (contractId) => {
    const response = await authFetch(`/Payment/contract/${contractId}`);
    if (!response || !response.ok) {
        throw new Error('Failed to fetch payments');
    }
    return response.json();
};

export const getPendingPaymentsForClient = async () => {
    const response = await authFetch(`/Payment/pending/client`);
    if (!response || !response.ok) {
        throw new Error('Failed to fetch pending payments');
    }
    return response.json();
};

