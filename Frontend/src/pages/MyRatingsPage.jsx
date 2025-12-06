
import React, { useState, useEffect } from 'react';
import { Star, Home, Calendar, Trash2, Eye, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import RatingStars from '../components/RatingStars';
import { authFetch } from '../api/authFetch';

const MyRatingsPage = () => {
  const [myRatings, setMyRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMyRatings();
  }, []);

  const fetchMyRatings = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await authFetch('/propertyreview/my-ratings', {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        }
      });

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Please login to view your reviews');
        }
        throw new Error(`Failed to fetch reviews: ${response.status}`);
      }

      const data = await response.json();
      setMyRatings(data);
    } catch (error) {
      console.error('Error fetching ratings:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteRating = async (ratingId) => {
    if (!window.confirm('Are you sure you want to delete this review?')) {
      return;
    }

    try {
      const response = await authFetch(`/propertyreview/${ratingId}`, {
        method: 'DELETE',
        headers: {
          'Accept': 'application/json',
        }
      });

      if (!response.ok) {
        throw new Error('Failed to delete review');
      }


      setMyRatings(prevRatings => 
        prevRatings.filter(rating => rating.id !== ratingId)
      );
      

      alert('Review deleted successfully!');
    } catch (error) {
      console.error('Error deleting rating:', error);
      alert(`Error deleting review: ${error.message}`);
    }
  };

  const handleViewProperty = (propertyId) => {

    window.location.href = `/properties?propertyId=${propertyId}`;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your reviews...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Unable to Load Reviews
          </h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={fetchMyRatings}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
  
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Reviews</h1>
        <p className="text-gray-600">
          Manage all your property reviews in one place
        </p>
        <div className="mt-4 flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg">
            <Star className="w-5 h-5 fill-blue-500" />
            <span className="font-semibold">{myRatings.length} Reviews</span>
          </div>
          <button
            onClick={fetchMyRatings}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Refresh
          </button>
        </div>
      </div>

      {myRatings.length === 0 ? (
        <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-white rounded-2xl border-2 border-dashed border-gray-300">
          <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Star className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No Reviews Yet
          </h3>
          <p className="text-gray-600 max-w-md mx-auto mb-6">
            You haven't reviewed any properties yet. Share your experiences to help others!
          </p>
          <Link 
            to="/properties" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Browse Properties
          </Link>
        </div>
      ) : (
        <>
    
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Star className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Reviews</p>
                  <p className="text-2xl font-bold text-gray-900">{myRatings.length}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Properties Reviewed</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {[...new Set(myRatings.map(r => r.propertyId))].length}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Average Rating</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {(myRatings.reduce((acc, r) => acc + r.score, 0) / myRatings.length).toFixed(1)}
                  </p>
                </div>
              </div>
            </div>
          </div>

      
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {myRatings.map((rating) => {
              const formattedDate = new Date(rating.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              });

              return (
                <div 
                  key={rating.id} 
                  className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 hover:border-blue-300"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-600 rounded-lg flex items-center justify-center">
                        <Home className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 text-lg">
                          {rating.property?.title || 'Property'}
                        </h4>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Calendar className="w-3 h-3" />
                          <span>{formattedDate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleViewProperty(rating.propertyId)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="View Property"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteRating(rating.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete Review"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="mb-4">
                    <RatingStars rating={rating.score} size="md" />
                  </div>

                  <p className="text-gray-700 mb-4 line-clamp-3 bg-gray-50 p-3 rounded-lg">
                    {rating.comment || "No comment provided."}
                  </p>

                  <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <span className="text-sm text-gray-500">
                      Review #{rating.id}
                    </span>
                    <div className="flex gap-3">
                      <Link 
                        to={`/property/${rating.propertyId}/reviews`}
                        className="text-sm text-blue-600 hover:text-blue-800 hover:underline font-medium"
                      >
                        View Property Reviews
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {myRatings.length > 0 && (
            <div className="mt-8 text-center text-gray-600 text-sm">
              Showing {myRatings.length} reviews
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default MyRatingsPage;