import React from "react";

const ReviewCard = ({ review }) => {
 return (
  <div className="relative p-4 mb-3 rounded-xl bg-gradient-to-r from-gray-50 to-white border border-gray-100 shadow-sm">
    <div className="flex items-start mb-3">
      <div className="flex-shrink-0 mr-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
          <span className="font-bold text-gray-600">
            {(review.client?.name?.charAt(0) || "A").toUpperCase()}
          </span>
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
          <h4 className="font-bold text-gray-900 truncate">
            {review.client?.name || "Anonymous"}
          </h4>
          <div className="flex items-center mt-1 sm:mt-0">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className={`text-lg ${
                  i < review.score ? 'text-yellow-400' : 'text-gray-300'
                }`}
              >
                ★
              </span>
            ))}
            <span className="ml-2 font-semibold text-gray-700">
              {review.score.toFixed(1)}
            </span>
          </div>
        </div>
        <p className="text-gray-600 mb-3 leading-relaxed">{review.comment}</p>
        <div className="text-sm text-gray-400">
          {new Date(review.createdAt).toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </div>
      </div>
    </div>
  </div>
);
};

export default ReviewCard;
