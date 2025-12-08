import React, { useState, useEffect } from 'react';
import { getMyContracts } from '../api/contractApi';
import { createPaymentRequest, getPaymentsByContract } from '../api/paymentApi';

const OwnerPayments = () => {
    const [contracts, setContracts] = useState([]);
    const [selectedContract, setSelectedContract] = useState(null);
    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');
    const [contractPayments, setContractPayments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchContracts();
    }, []);

    useEffect(() => {
        if (selectedContract) {
            fetchPayments(selectedContract);
        }
    }, [selectedContract]);

    const fetchContracts = async () => {
        try {
            const data = await getMyContracts();
            setContracts(data);
        } catch (error) {
            console.error("Error fetching contracts:", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchPayments = async (contractId) => {
        try {
            const data = await getPaymentsByContract(contractId);
            setContractPayments(data);
        } catch (error) {
            console.error("Error fetching payments:", error);
        }
    };

    const handleCreateRequest = async (e) => {
        e.preventDefault();
        try {
            await createPaymentRequest({
                contractId: selectedContract,
                amount: parseFloat(amount),
                description
            });
            alert('Payment request sent!');
            setAmount('');
            setDescription('');
            fetchPayments(selectedContract);
        } catch (error) {
            console.error("Error sending payment request:", error);
            alert(`Failed to send request: ${error.message}`);
        }
    };

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Payment Requests</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-semibold mb-4">Select Contract</h2>
                    {loading ? <p>Loading contracts...</p> : (
                        <select
                            className="w-full p-2 border rounded mb-4"
                            onChange={(e) => setSelectedContract(e.target.value)}
                            value={selectedContract || ''}
                        >
                            <option value="">-- Select a Contract --</option>
                            {contracts.map(c => (
                                <option key={c.id} value={c.id}>
                                    Contract #{c.id} - {c.propertyTitle} - Client: {c.clientName}
                                </option>
                            ))}
                        </select>
                    )}

                    {selectedContract && (
                        <form onSubmit={handleCreateRequest}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-1">Amount</label>
                                <input
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    className="w-full p-2 border rounded"
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-1">Description</label>
                                <input
                                    type="text"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="w-full p-2 border rounded"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                            >
                                Send Request
                            </button>
                        </form>
                    )}
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-semibold mb-4">Payment History</h2>
                    {!selectedContract ? (
                        <p className="text-gray-500">Select a contract to view payments.</p>
                    ) : (
                        <div className="space-y-4">
                            {contractPayments.length === 0 ? <p>No payments found.</p> : contractPayments.map(p => (
                                <div key={p.id} className="border-b pb-2">
                                    <div className="flex justify-between">
                                        <span className="font-medium">${p.amount}</span>
                                        <span className={`px-2 py-1 rounded text-xs ${p.status === 1 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {p.status === 1 ? 'Paid' : 'Pending'}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600">{p.description}</p>
                                    <p className="text-xs text-gray-400">{new Date(p.createdAt).toLocaleDateString()}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default OwnerPayments;
