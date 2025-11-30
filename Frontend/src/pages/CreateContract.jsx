import { useEffect, useState } from "react";
import { authFetch } from "../api/authFetch";

function CreateContract() {
    const [acceptedApplications, setAcceptedApplications] = useState([]);
    const [contracts, setContracts] = useState([]);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [selectedApp, setSelectedApp] = useState(null);
    const [formData, setFormData] = useState({
        description: "",
        startDate: "",
        endDate: ""
    });

    const token = localStorage.getItem("token");

    useEffect(() => {
        fetchAcceptedApplications();
        fetchMyContracts();
    }, []);

    const fetchAcceptedApplications = async () => {
        try {
            const res = await authFetch("/contract/owner/accepted-applications", {
                headers: { "Authorization": `Bearer ${token}` }
            });

            const data = await res.json();
            console.log("Accepted apps:", data);

            setAcceptedApplications(Array.isArray(data) ? data : []);
        } catch (err) {
            console.log("Error loading accepted apps:", err);
        }
    };

    const fetchMyContracts = async () => {
        try {
            const res = await authFetch("/contract/my-contracts", {
                headers: { "Authorization": `Bearer ${token}` }
            });

            const data = await res.json();
            console.log("Contracts:", data);

            setContracts(Array.isArray(data) ? data : []);
        } catch (err) {
            console.log("Error loading contracts:", err);
        }
    };

    const openCreateForm = (application) => {
        setSelectedApp(application);

        setFormData({
            description: `Kontratë për pronën: ${application.property?.title}`,
            startDate: "",
            endDate: ""
        });

        setShowCreateForm(true);
    };

    const createContract = async () => {
        try {
            const contractData = {
                applicationId: selectedApp.id,
                description: formData.description,
                startDate: formData.startDate,
                endDate: formData.endDate
            };

            const res = await authFetch("/contract/CreateContract", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(contractData)
            });

            if (!res.ok) {
                const text = await res.text();
                alert("Gabim: " + text);
                return;
            }

            alert("Kontrata u krijua me sukses!");
            setShowCreateForm(false);
            setSelectedApp(null);
            fetchMyContracts();
        } catch (err) {
            console.log("Error creating contract:", err);
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6">Menaxhimi i Kontratave</h1>

            {/* LISTA E APLIKIMEVE TË PRANUARA */}
            <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4">Aplikimet e pranuara</h2>

                {acceptedApplications.length === 0 && (
                    <p className="text-gray-500">Nuk ka aplikime të pranuara.</p>
                )}

                {acceptedApplications.map(app => (
                    <div key={app.id} className="border p-4 rounded mb-4 shadow">
                        <p><strong>Property:</strong> {app.property?.title}</p>
                        <p><strong>Klienti:</strong> {app.client?.user?.name}</p>
                        <p><strong>Data e Aplikimit:</strong> {new Date(app.applicationDate).toLocaleDateString()}</p>

                        <button
                            onClick={() => openCreateForm(app)}
                            className="mt-3 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                        >
                            Krijo Kontratë
                        </button>
                    </div>
                ))}
            </div>

            {/* LISTA E KONTRATAVE */}
            <div>
                <h2 className="text-xl font-semibold mb-4">Kontratat e mia</h2>

                {contracts.length === 0 && (
                    <p className="text-gray-500">Nuk keni kontrata.</p>
                )}

                {contracts.map(contract => (
                    <div key={contract.id} className="border p-4 rounded mb-4 shadow">
                        <p><strong>ID:</strong> {contract.id}</p>
                        <p><strong>Status:</strong> {contract.contractStatus}</p>
                        <p><strong>Klienti:</strong> {contract.clientName}</p>
                        <p><strong>Prona:</strong> {contract.propertyTitle}</p>
                        <p><strong>Fillimi:</strong> {new Date(contract.startDate).toLocaleDateString()}</p>
                        <p><strong>Mbarimi:</strong> {new Date(contract.endDate).toLocaleDateString()}</p>

                        {contract.clientSignature
                            ? <p className="mt-3 text-green-600 font-semibold">Nënshkruar nga klienti ✔️</p>
                            : <p className="mt-3 text-yellow-600 font-semibold">Duke pritur nënshkrimin...</p>}
                    </div>
                ))}
            </div>

            {/* MODALI PËR KRIJIM KONTRATE */}
            {showCreateForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
                        <h3 className="text-lg font-bold mb-4">Krijo Kontratë të Re</h3>

                        <label className="block mb-2">Përshkrimi</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full p-2 border rounded mb-3"
                            rows="3"
                        />

                        <label className="block mb-2">Data e Fillimit</label>
                        <input
                            type="date"
                            value={formData.startDate}
                            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                            className="w-full p-2 border rounded mb-3"
                        />

                        <label className="block mb-2">Data e Mbarimit</label>
                        <input
                            type="date"
                            value={formData.endDate}
                            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                            className="w-full p-2 border rounded mb-3"
                        />

                        <div className="flex gap-2">
                            <button
                                onClick={createContract}
                                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                            >
                                Krijo Kontratën
                            </button>

                            <button
                                onClick={() => setShowCreateForm(false)}
                                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                            >
                                Anulo
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default CreateContract;
