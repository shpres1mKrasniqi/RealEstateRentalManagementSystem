import React, { useState, useEffect } from 'react';
import { getAllProperties } from '../api/propertyApi';
import { getAllOwners } from '../api/ownerApi';
import { createApplication } from '../api/applicationApi';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from "react-router-dom";
const ClientProperties = () => {
      const navigate = useNavigate(); 
    const [properties, setProperties] = useState([]);
    const [owners, setOwners] = useState([]);
    const [filters, setFilters] = useState({
        ownerId: '',
        isActive: true 
    });
    const [selectedProperty, setSelectedProperty] = useState(null);
    const [open, setOpen] = useState(false);
    const [applying, setApplying] = useState(false);

    useEffect(() => {
        fetchOwners();
        fetchProperties();
    }, []);

    useEffect(() => {
        fetchProperties();
    }, [filters]);

    const fetchOwners = async () => {
        try {
            const data = await getAllOwners();
            setOwners(data);
        } catch (error) {
            console.error("Failed to fetch owners", error);
            toast.error("Failed to load owners.");
        }
    };

    const fetchProperties = async () => {
        try {
            const data = await getAllProperties(
                filters.ownerId || null,
                filters.isActive === '' ? null : filters.isActive
            );
            setProperties(data);
        } catch (error) {
            console.error("Failed to fetch properties", error);
            toast.error("Failed to load properties.");
        }
    };

    const handleFilterChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFilters(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleOpen = (property) => {
        setSelectedProperty(property);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setSelectedProperty(null);
    };

    const handleApply = async () => {
        if (!selectedProperty) return;

        setApplying(true);
        try {
            await createApplication(selectedProperty.id);
            toast.success(`Application submitted for ${selectedProperty.title}!`);
            handleClose();
        } catch (error) {
            if (error.message && error.message.includes('already applied')) {
                toast.error('You have already applied for this property');
            } else {
                toast.error('Failed to submit application. Please try again.');
            }
            console.error(error);
        } finally {
            setApplying(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <ToastContainer />
            <div className="max-w-7xl mx-auto">
             
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Available Properties</h1>
                    {/* <button
                        onClick={() => window.location.href = '/my-applications'}
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md flex items-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        My Applications
                    </button> */}
                </div>

               
                <div className="bg-white p-6 rounded-lg shadow-md mb-8 flex flex-wrap gap-4 items-end">
                    <div className="w-full md:w-1/3">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Owner</label>
                        <select
                            name="ownerId"
                            value={filters.ownerId}
                            onChange={handleFilterChange}
                            className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 border"
                        >
                            <option value="">All Owners</option>
                            {owners.map(owner => (
                                <option key={owner.ownerId} value={owner.ownerId}>
                                    {owner.company || owner.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex items-center mb-2">
                        <input
                            type="checkbox"
                            name="isActive"
                            id="isActive"
                            checked={filters.isActive}
                            onChange={handleFilterChange}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label htmlFor="isActive" className="ml-2 block text-sm text-gray-900">
                            Show Active Only
                        </label>
                    </div>
                </div>

             
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {properties.map(property => (
                        <div key={property.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer" onClick={() => handleOpen(property)}>
                            <div className="h-48 bg-gray-300 flex items-center justify-center text-gray-500 overflow-hidden">
                                {property.imageUrl ? (
                                    <img src={`https://localhost:7145${property.imageUrl}`} alt={property.title} className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-4xl">🏠</span>
                                )}
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">{property.title}</h3>
                                <p className="text-gray-600 mb-4 line-clamp-2">{property.description}</p>
                                <div className="flex justify-between items-center">
                                    <span className="text-2xl font-bold text-blue-600">${property.price}</span>
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${property.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                        {property.isActive ? 'Active' : 'Inactive'}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-500 mt-4">
                                    Listed by: {property.owner?.company || 'Unknown'}
                                </p>

                                <button
                                    onClick={(e) => {
                                        e.stopPropagation(); // mos e trigger modalin
                                        navigate(`/property/${property.id}`);
                                    }}
                                    className="mt-3 w-full bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors"
                                >
                                    Rate this Property
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {properties.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                        No properties found matching your filters.
                    </div>
                )}

          
                {open && selectedProperty && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-black/50 backdrop-blur-sm p-4 md:p-0">
                        <div className="relative w-full max-w-2xl max-h-full rounded-lg bg-white shadow-2xl ring-1 ring-gray-200">
                        
                            <div className="flex items-center justify-between border-b p-4 md:p-5 rounded-t">
                                <h3 className="text-xl font-semibold text-gray-900">
                                    {selectedProperty.title}
                                </h3>
                                <button
                                    type="button"
                                    onClick={handleClose}
                                    className="ms-auto inline-flex h-8 w-8 items-center justify-center rounded-lg bg-transparent text-sm text-gray-400 hover:bg-gray-200 hover:text-gray-900"
                                >
                                    <svg className="h-3 w-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6" />
                                    </svg>
                                    <span className="sr-only">Close modal</span>
                                </button>
                            </div>
                     
                            <div className="p-4 md:p-5 space-y-4 max-h-[60vh] overflow-y-auto">
                                <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 mb-4 overflow-hidden">
                                    {selectedProperty.imageUrl ? (
                                        <img src={`https://localhost:7145${selectedProperty.imageUrl}`} alt={selectedProperty.title} className="w-full h-full object-cover" />
                                    ) : (
                                        <span className="text-6xl">🏠</span>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <h4 className="font-semibold text-gray-900">Price</h4>
                                        <p className="text-xl text-blue-600">${selectedProperty.price}/month</p>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900">Status</h4>
                                        <p className={`${selectedProperty.isActive ? 'text-green-600' : 'text-red-600'}`}>
                                            {selectedProperty.isActive ? 'Available' : 'Unavailable'}
                                        </p>
                                    </div>
                                    <div className="col-span-2">
                                        <h4 className="font-semibold text-gray-900">Address</h4>
                                        <p className="text-gray-700">{selectedProperty.address}</p>
                                    </div>
                                    <div className="col-span-2">
                                        <h4 className="font-semibold text-gray-900">Description</h4>
                                        <p className="text-gray-700 whitespace-pre-line">{selectedProperty.description}</p>
                                    </div>
                                    <div className="col-span-2">
                                        <h4 className="font-semibold text-gray-900">Owner</h4>
                                        <p className="text-gray-700">{selectedProperty.owner?.company || 'Unknown'}</p>
                                    </div>
                                </div>
                            </div>
                  
                            <div className="flex items-center justify-end rounded-b border-t border-gray-200 p-4 md:p-5 space-x-2">
                                <button
                                    onClick={handleClose}
                                    type="button"
                                    className="rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-900 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:outline-none focus:ring-4 focus:ring-gray-100"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleApply}
                                    type="button"
                                    disabled={applying}
                                    className="rounded-lg bg-blue-700 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {applying ? 'Submitting...' : 'Apply Now'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ClientProperties;
