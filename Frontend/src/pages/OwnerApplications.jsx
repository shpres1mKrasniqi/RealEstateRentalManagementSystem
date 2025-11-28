import { useState, useEffect } from 'react';
import { getOwnerApplications, updateApplicationStatus } from '../api/applicationApi';
import { toast } from 'react-toastify';

export default function OwnerApplications() {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const data = await getOwnerApplications();
            setApplications(data);
        } catch (error) {
            toast.error('Failed to load applications');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (applicationId, status) => {
        try {
            await updateApplicationStatus(applicationId, status);
            toast.success(`Application ${status === 1 ? 'accepted' : 'rejected'} successfully`);
            fetchApplications(); // Refresh the list
        } catch (error) {
            toast.error('Failed to update application status');
            console.error(error);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'Accepted':
                return 'bg-green-100 text-green-800';
            case 'Rejected':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="text-xl">Loading...</div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-6">Property Applications</h1>

            {applications.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">No applications received yet.</p>
                </div>
            ) : (
                <div className="grid gap-6">
                    {applications.map((app) => (
                        <div key={app.id} className="bg-white rounded-lg shadow-md p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex-1">
                                    <h2 className="text-xl font-semibold mb-2">{app.propertyTitle}</h2>
                                    <p className="text-gray-600 mb-1">
                                        <span className="font-medium">Applicant:</span> {app.clientName}
                                    </p>
                                    <p className="text-gray-600">
                                        <span className="font-medium">Applied on:</span> {new Date(app.applicationDate).toLocaleDateString()}
                                    </p>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(app.applicationStatus)}`}>
                                    {app.applicationStatus}
                                </span>
                            </div>

                            {app.applicationStatus === 'Pending' && (
                                <div className="flex gap-3 mt-4">
                                    <button
                                        onClick={() => handleStatusUpdate(app.id, 1)} // 1 = Accepted
                                        className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                                    >
                                        Accept
                                    </button>
                                    <button
                                        onClick={() => handleStatusUpdate(app.id, 2)} // 2 = Rejected
                                        className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                                    >
                                        Reject
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
