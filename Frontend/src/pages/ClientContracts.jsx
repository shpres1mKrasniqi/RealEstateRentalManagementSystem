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
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                        Kontratat e mia
                    </h1>
                    <p className="text-gray-500 mt-2">Menaxhoni të gjitha kontratat tuaja në një vend</p>
                </div>

                {contracts.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-700 mb-2">Nuk keni kontrata</h3>
                        <p className="text-gray-500">Asnjë kontratë nuk është gjetur në llogarinë tuaj</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {contracts.map((contract) => (
                            <div 
                                key={contract.id} 
                                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
                            >
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-50 text-indigo-700">
                                                ID: {contract.id}
                                            </span>
                                            <div className={`mt-2 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                                                contract.contractStatus === 'ACTIVE' 
                                                    ? 'bg-emerald-50 text-emerald-700' 
                                                    : 'bg-amber-50 text-amber-700'
                                            }`}>
                                                <span className="w-2 h-2 rounded-full mr-2 bg-current"></span>
                                                {contract.contractStatus}
                                            </div>
                                        </div>
                                       <div className="text-right">
                                          <div className="text-xs text-gray-500">Data e krijimit</div>
                                             <div className="font-medium">
                                               {contract.createdAt ? contract.createdAt.split('T')[0] : 'N/A'}
                                              </div>
                                        </div>
                                    </div>

                                    <div className="space-y-3 mb-6">
                                        <div className="flex items-center">
                                            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center mr-3">
                                                <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <div className="text-sm text-gray-500">Pronari</div>
                                                <div className="font-medium">{contract.ownerName}</div>
                                            </div>
                                        </div>

                                        <div className="flex items-center">
                                            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mr-3">
                                                <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <div className="text-sm text-gray-500">Klienti</div>
                                                <div className="font-medium">{contract.clientName}</div>
                                            </div>
                                        </div>

                                        <div className="flex items-center">
                                            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center mr-3">
                                                <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                                </svg>
                                            </div>
                                            <div>
                                                <div className="text-sm text-gray-500">Prona</div>
                                                <div className="font-medium">{contract.propertyTitle}</div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 mb-6">
                                        <h4 className="font-semibold text-gray-700 mb-3 flex items-center">
                                            <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                            </svg>
                                            Statusi i nënshkrimeve
                                        </h4>
                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm text-gray-600">Pronari</span>
                                                <div className="flex items-center">
                                                    {contract.ownerSignature ? (
                                                        <>
                                                            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center mr-2">
                                                                <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                                                </svg>
                                                            </div>
                                                            <span className="text-emerald-600 font-medium">Nënshkruar</span>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mr-2">
                                                                <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                                                </svg>
                                                            </div>
                                                            <span className="text-red-600 font-medium">Nuk është nënshkruar</span>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm text-gray-600">Klienti</span>
                                                <div className="flex items-center">
                                                    {contract.clientSignature ? (
                                                        <>
                                                            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center mr-2">
                                                                <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                                                </svg>
                                                            </div>
                                                            <span className="text-emerald-600 font-medium">Nënshkruar</span>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center mr-2">
                                                                <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                                </svg>
                                                            </div>
                                                            <span className="text-amber-600 font-medium">Pritet nënshkrimi</span>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {!contract.clientSignature ? (
                                        <button
                                            onClick={() => signContract(contract.id)}
                                            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 px-4 rounded-xl hover:shadow-lg hover:shadow-indigo-200 transition-all duration-300 flex items-center justify-center group"
                                        >
                                            <svg className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                            </svg>
                                            Nënshkruaj Kontratën
                                        </button>
                                    ) : (
                                        <div className="bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-100 rounded-xl p-4 text-center">
                                            <div className="flex items-center justify-center text-emerald-600">
                                                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center mr-3">
                                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                </div>
                                                <div>
                                                    <div className="font-semibold">Kontrata është nënshkruar</div>
                                                    <div className="text-sm">Ju e keni nënshkruar këtë kontratë</div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default ClientContracts;