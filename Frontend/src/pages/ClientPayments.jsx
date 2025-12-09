import React, { useState, useEffect } from 'react';
import { getPendingPaymentsForClient, payPayment } from '../api/paymentApi';

const ClientPayments = () => {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPayments();
    }, []);

    const fetchPayments = async () => {
        try {
            const data = await getPendingPaymentsForClient();
            setPayments(data);
        } catch (error) {
            console.error("Error fetching payments:", error);
        } finally {
            setLoading(false);
        }
    };

    const handlePay = async (id) => {
        if (!window.confirm("Confirm payment?")) return;
        try {
            await payPayment(id);
            alert("Payment successful!");
            fetchPayments(); // Refresh list
        } catch (error) {
            console.error("Error paying:", error);
            alert("Payment failed.");
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6">Pending Payments</h1>
            {payments.length === 0 ? (
                <p>No pending payments.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {payments.map(payment => (
                        <div key={payment.id} className="bg-white p-6 rounded-lg shadow border-l-4 border-yellow-500">
                            <h3 className="text-xl font-bold mb-2">${payment.amount}</h3>
                            <p className="text-gray-600 mb-4">{payment.description}</p>
                            <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                                <span>Date: {new Date(payment.createdAt).toLocaleDateString()}</span>
                                <span className="text-yellow-600 font-medium">Pending</span>
                            </div>
                            <button
                                onClick={() => handlePay(payment.id)}
                                className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
                            >
                                Pay Now
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ClientPayments;
