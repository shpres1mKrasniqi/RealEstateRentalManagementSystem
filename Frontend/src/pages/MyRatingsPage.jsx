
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
  <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-6 px-4 sm:px-6 lg:px-8">
    <div className="max-w-7xl mx-auto">
   
      <div className="mb-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              My Reviews
              <span className="block text-lg md:text-xl font-normal text-gray-600 mt-1">
                Manage all your property reviews in one place
              </span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 rounded-xl border border-blue-100 shadow-sm">
              <Star className="w-5 h-5 fill-blue-500" />
              <span className="font-semibold">{myRatings.length} Reviews</span>
            </div>
            <button
              onClick={fetchMyRatings}
              className="px-4 py-2.5 bg-white text-gray-700 rounded-xl border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 shadow-sm hover:shadow flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
          </div>
        </div>
      </div>


      {myRatings.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 px-4 bg-gradient-to-br from-white to-gray-50 rounded-2xl border-2 border-dashed border-gray-300 shadow-inner">
          <div className="relative mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center">
              <Star className="w-12 h-12 text-blue-500" />
            </div>
            <div className="absolute -top-1 -right-1 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <Plus className="w-4 h-4 text-white" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            No Reviews Yet
          </h3>
          <p className="text-gray-600 max-w-md text-center mb-8 text-lg">
            You haven't reviewed any properties yet. Share your experiences to help others make better decisions!
          </p>
          <Link 
            to="/properties" 
            className="group inline-flex items-center gap-3 px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <Search className="w-5 h-5" />
            <span className="font-semibold">Browse Properties</span>
            <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      ) : (
        <>
        
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            <div className="bg-gradient-to-br from-white to-blue-50 p-6 rounded-2xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-md">
                  <Star className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium mb-1">Total Reviews</p>
                  <p className="text-3xl font-bold text-gray-900">{myRatings.length}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-blue-50">
                <p className="text-xs text-blue-600">
                  All your submitted reviews
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-white to-green-50 p-6 rounded-2xl border border-green-100 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-md">
                  <Home className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium mb-1">Properties Reviewed</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {[...new Set(myRatings.map(r => r.propertyId))].length}
                  </p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-green-50">
                <p className="text-xs text-green-600">
                  Unique properties you've reviewed
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-white to-purple-50 p-6 rounded-2xl border border-purple-100 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl flex items-center justify-center shadow-md">
                  <BarChart3 className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium mb-1">Average Rating</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {(myRatings.reduce((acc, r) => acc + r.score, 0) / myRatings.length).toFixed(1)}
                    <span className="text-lg text-gray-500 ml-1">/ 5.0</span>
                  </p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-purple-50">
                <p className="text-xs text-purple-600">
                  Your average rating across all reviews
                </p>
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

              const ratingColors = [
                "from-red-500 to-pink-600",
                "from-orange-500 to-amber-600",
                "from-yellow-500 to-amber-600",
                "from-lime-500 to-green-600",
                "from-emerald-500 to-teal-600"
              ];

              const ratingColor = ratingColors[Math.min(Math.max(Math.floor(rating.score) - 1, 0), 4)];

              return (
                <div 
                  key={rating.id} 
                  className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-xl transition-all duration-300 hover:border-blue-300 hover:scale-[1.02]"
                >
                
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                    <div className="flex items-start gap-4">
                      <div className={`w-14 h-14 bg-gradient-to-br ${ratingColor} rounded-xl flex items-center justify-center shadow-md`}>
                        <Home className="w-7 h-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900 text-lg mb-1 line-clamp-1">
                          {rating.property?.title || 'Property'}
                        </h4>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Calendar className="w-4 h-4" />
                          <span>{formattedDate}</span>
                          <span className="mx-2">•</span>
                          <span className="font-medium text-blue-600">
                            {rating.score.toFixed(1)} rating
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleViewProperty(rating.propertyId)}
                        className="p-2.5 text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-200 hover:scale-110"
                        title="View Property"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDeleteRating(rating.id)}
                        className="p-2.5 text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200 hover:scale-110"
                        title="Delete Review"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                 
                  <div className="mb-5">
                    <div className="flex items-center gap-3">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 ${i < rating.score ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-300 text-gray-300'}`}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-medium text-gray-700">
                        {rating.score.toFixed(1)} out of 5
                      </span>
                    </div>
                  </div>

                
                  <div className="mb-6">
                    <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100 group-hover:bg-blue-50/50 group-hover:border-blue-100 transition-colors">
                      {rating.comment || "No comment provided."}
                    </p>
                  </div>

                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                        <Hash className="w-4 h-4 text-gray-600" />
                      </div>
                      <span className="text-sm text-gray-500">
                        Review #{rating.id}
                      </span>
                    </div>
                    <div className="flex gap-3">
                      <Link 
                        to={`/property/${rating.propertyId}/reviews`}
                        className="group/view inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 rounded-xl hover:from-blue-100 hover:to-indigo-100 transition-all duration-200 border border-blue-100 hover:border-blue-200"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span className="font-medium">View All Reviews</span>
                        <ChevronRight className="w-4 h-4 transition-transform group-hover/view:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>


          {myRatings.length > 0 && (
            <div className="mt-10 pt-6 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-gray-600">
                  <p className="font-medium">
                    Showing <span className="text-blue-600">{myRatings.length}</span> reviews
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Sorted by most recent
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={fetchMyRatings}
                    className="text-sm text-gray-600 hover:text-gray-900 hover:underline"
                  >
                    Load more reviews
                  </button>
                  <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                  <button className="text-sm text-blue-600 hover:text-blue-800 hover:underline">
                    Export reviews
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  </div>
);
};

export default MyRatingsPage;