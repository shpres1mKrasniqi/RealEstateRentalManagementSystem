import { useEffect, useState } from "react";
import { authFetch } from "../api/authFetch";

function ClientContracts() {
    const [contracts, setContracts] = useState([]);

    useEffect(() => {
        fetchContracts();
    }, []);

    const fetchContracts = async () => {
        try {
            const res = await authFetch("/contract/my-contracts", {
                method: "GET"
            });

            const data = await res.json();
            console.log("API returned:", data);

            if (Array.isArray(data)) {
                setContracts(data);
            } else {
                setContracts([]);
            }
        } catch (err) {
            console.log(err);
        }
    };

    const signContract = async (id) => {
        try {
            const res = await authFetch(`/contract/${id}/sign`, {
                method: "PUT"
            });

            if (res.ok) {
                alert("Kontrata u nënshkrua me sukses!");
                await fetchContracts();
            } else {
                alert("Gabim në nënshkrimin e kontratës");
            }
        } catch (err) {
            console.log(err);
            alert("Gabim në nënshkrimin e kontratës");
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Kontratat e mia</h1>

            {contracts.map((contract) => (
                <div 
                    key={contract.id} 
                    className="border p-4 rounded mb-4 shadow"
                >
                    <p><strong>Kontrata ID:</strong> {contract.id}</p>
                    <p><strong>Status:</strong> {contract.contractStatus}</p>
                    <p><strong>Pronari:</strong> {contract.ownerName}</p>
                    <p><strong>Klienti:</strong> {contract.clientName}</p>
                    <p><strong>Prona:</strong> {contract.propertyTitle}</p>

                    <div className="mt-3 p-3 bg-gray-50 rounded">
                        <p><strong>Nënshkrimet:</strong></p>

                        <p>
                            Pronari:{" "}
                            {contract.ownerSignature ? (
                                <span className="text-green-600">
                                    ✅ {contract.ownerSignature}
                                </span>
                            ) : (
                                <span className="text-red-600">
                                    ❌ Nuk është nënshkruar
                                </span>
                            )}
                        </p>

                        <p>
                            Klienti:{" "}
                            {contract.clientSignature ? (
                                <span className="text-green-600">
                                    ✅ {contract.clientSignature}
                                </span>
                            ) : (
                                <span className="text-red-600">
                                    ❌ Nuk është nënshkruar
                                </span>
                            )}
                        </p>
                    </div>

                    {!contract.clientSignature ? (
                        <button
                            onClick={() => signContract(contract.id)}
                            className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                        >
                            Nënshkruaj Kontratën
                        </button>
                    ) : (
                        <p className="mt-3 text-green-600 font-semibold">
                            Kontrata është nënshkruar nga ju ✔️
                        </p>
                    )}
                </div>
            ))}

            {contracts.length === 0 && (
                <p className="text-gray-500">Nuk keni kontrata</p>
            )}
        </div>
    );
}

export default ClientContracts;
