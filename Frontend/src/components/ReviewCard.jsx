import React from "react";

const ReviewCard = ({ review }) => {
  return (
    <div className="border p-3 rounded-md shadow mb-2">
      <div className="flex justify-between items-center mb-1">
        <span className="font-bold">{review.client?.name || "Anonymous"}</span>
        <span>{review.score} ⭐</span>
      </div>
      <p>{review.comment}</p>
      <small className="text-gray-500">{new Date(review.createdAt).toLocaleString()}</small>
    </div>
  );
};

export default ReviewCard;
