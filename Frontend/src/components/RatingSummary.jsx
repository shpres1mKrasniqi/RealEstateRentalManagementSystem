import React from "react";

const RatingSummary = ({ summary }) => {
  if (!summary) return null;

  return (
    <div className="border p-4 rounded-md shadow mb-4">
      <h3 className="font-bold mb-2">Rating Summary</h3>
      <p>Average Rating: {summary.averageRating} ⭐</p>
      <p>Total Reviews: {summary.totalReviews}</p>
      <div className="mt-2">
        {[5,4,3,2,1].map(n => (
          <div key={n} className="flex items-center">
            <span className="w-12">{n} ⭐</span>
            <div className="bg-gray-200 flex-1 h-4 rounded mr-2">
              <div
                className="bg-yellow-400 h-4 rounded"
                style={{ width: `${(summary[`rating${n}`] / summary.totalReviews) * 100 || 0}%` }}
              ></div>
            </div>
            <span>{summary[`rating${n}`]}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RatingSummary;
