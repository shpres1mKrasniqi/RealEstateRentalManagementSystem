import React from "react";
import { Star, Users, BarChart3 } from "lucide-react";

const RatingSummary = ({ summary }) => {
  if (!summary) return null;

  const ratingPercentages = [5, 4, 3, 2, 1].map(n => ({
    stars: n,
    count: summary[`rating${n}`] || 0,
    percentage: ((summary[`rating${n}`] || 0) / summary.totalReviews) * 100 || 0
  }));

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 md:p-6 mb-6 shadow-sm">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center">
          <BarChart3 className="w-5 h-5 text-blue-600" />
        </div>
        <h3 className="text-lg md:text-xl font-semibold text-gray-900">
          Rating Overview
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
              <Star className="w-6 h-6 text-white fill-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600 font-medium">Average Rating</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl md:text-3xl font-bold text-gray-900">
                  {summary.averageRating.toFixed(1)}
                </span>
                <span className="text-gray-500">/ 5.0</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-gray-700 to-gray-900 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Reviews</p>
              <p className="text-2xl md:text-3xl font-bold text-gray-900">
                {summary.totalReviews}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium text-gray-900">Rating Distribution</h4>
        {ratingPercentages.map(({ stars, count, percentage }) => (
          <div key={stars} className="flex items-center gap-3">

            <div className="flex items-center w-16 gap-1">
              <span className="text-sm font-medium text-gray-700 w-5">{stars}</span>
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            </div>

       
            <div className="flex-1">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>

          
            <div className="w-16 text-right">
              <span className="text-sm font-medium text-gray-900">
                {count}
              </span>
              <span className="text-xs text-gray-500 ml-1">
                ({percentage.toFixed(0)}%)
              </span>
            </div>
          </div>
        ))}
      </div>

 
      <div className="mt-6 pt-5 border-t border-gray-100 grid grid-cols-3 gap-3 text-center">
        <div>
          <p className="text-sm text-gray-600">Excellent</p>
          <p className="text-lg font-semibold text-gray-900">
            {summary.rating5 || 0}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Good</p>
          <p className="text-lg font-semibold text-gray-900">
            {summary.rating4 || 0}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Average & Below</p>
          <p className="text-lg font-semibold text-gray-900">
            {(summary.rating3 || 0) + (summary.rating2 || 0) + (summary.rating1 || 0)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default RatingSummary;