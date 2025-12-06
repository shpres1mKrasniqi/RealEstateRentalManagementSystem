import React, { useState, useEffect } from "react";
import { authFetch } from "../api/authFetch";

const RatingForm = ({ propertyId, existingRating, onRatingSaved }) => {
  const [score, setScore] = useState(existingRating?.score || 1);
  const [comment, setComment] = useState(existingRating?.comment || "");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = existingRating 
        ? `/PropertyReview/${existingRating.id}` 
        : "/PropertyReview";

      const method = existingRating ? "PUT" : "POST";

      const body = existingRating 
        ? JSON.stringify({ rating: score, comment })
        : JSON.stringify({ propertyId, rating: score, comment });

      const response = await authFetch(url, { method, body });
      if (!response.ok) throw new Error("Something went wrong");

      const data = await response.json();
      onRatingSaved(data);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border p-4 rounded-md shadow-md">
      <div className="mb-2">
        <label className="block mb-1 font-semibold">Rate this property:</label>
        <select 
          value={score} 
          onChange={(e) => setScore(parseInt(e.target.value))}
          className="border rounded p-1"
        >
          {[1,2,3,4,5].map(n => (
            <option key={n} value={n}>{n} Star{n > 1 ? 's' : ''}</option>
          ))}
        </select>
      </div>

      <div className="mb-2">
        <label className="block mb-1 font-semibold">Comment:</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full border rounded p-2"
          rows="3"
        ></textarea>
      </div>

      <button 
        type="submit" 
        disabled={loading} 
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        {existingRating ? "Update Review" : "Submit Review"}
      </button>
    </form>
  );
};

export default RatingForm;
