import React, { useState, useEffect } from "react";
import { authFetch } from "../api/authFetch";
import { Star, Send, Edit2, Loader2 } from "lucide-react";
import RatingStars from "./RatingStars";

const RatingForm = ({ propertyId, existingRating, onRatingSaved }) => {
  const [score, setScore] = useState(existingRating?.score || 5);
  const [comment, setComment] = useState(existingRating?.comment || "");
  const [loading, setLoading] = useState(false);
  const [characterCount, setCharacterCount] = useState(
    existingRating?.comment?.length || 0,
  );

  const handleCommentChange = (e) => {
    const value = e.target.value;
    setComment(value);
    setCharacterCount(value.length);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim() || loading) return;

    setLoading(true);

    try {
      const url = existingRating
        ? `/PropertyReview/${existingRating.id}`
        : "/PropertyReview";

      const method = existingRating ? "PUT" : "POST";

      const body = existingRating
        ? JSON.stringify({ rating: score, comment: comment.trim() })
        : JSON.stringify({
            propertyId,
            rating: score,
            comment: comment.trim(),
          });

      const response = await authFetch(url, { method, body });
      if (!response.ok) throw new Error("Something went wrong");

      const data = await response.json();
      onRatingSaved(data);

      if (!existingRating) {
        setScore(5);
        setComment("");
        setCharacterCount(0);
      }
    } catch (err) {
      alert("Failed to save review. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl border border-gray-200 p-5 md:p-6 shadow-sm"
    >
      <div className="flex items-center gap-3 mb-6">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            existingRating
              ? "bg-gradient-to-br from-blue-50 to-blue-100"
              : "bg-gradient-to-br from-green-50 to-emerald-100"
          }`}
        >
          {existingRating ? (
            <Edit2 className="w-5 h-5 text-blue-600" />
          ) : (
            <Star className="w-5 h-5 text-green-600" />
          )}
        </div>
        <div>
          <h4 className="font-semibold text-gray-900">
            {existingRating ? "Edit Your Review" : "Write Your Review"}
          </h4>
          <p className="text-sm text-gray-600">
            {existingRating ? "Update your thoughts" : "Share your experience"}
          </p>
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-900 mb-3">
          Select Rating
        </label>
        <div className="flex flex-col items-center">
          <RatingStars
            rating={score}
            size="lg"
            interactive={true}
            onChange={setScore}
            showNumber={true}
          />
          <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
            <span className="font-medium">{score}</span>
            <span className="text-gray-500">out of 5</span>
            {score === 5 && (
              <span className="text-green-600 font-medium ml-2">
                ⭐ Excellent
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-900 mb-3">
          Your Review
        </label>
        <div className="relative">
          <textarea
            data-cy="your-review"
            value={comment}
            onChange={handleCommentChange}
            className="w-full min-h-[120px] p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
            rows="4"
            placeholder="Share your experience with this property..."
            maxLength={500}
          />
          <div className="flex justify-between items-center mt-2">
            <div className="text-xs text-gray-500">
              Share specific details about your stay
            </div>
            <div
              className={`text-xs ${characterCount >= 450 ? "text-amber-600" : "text-gray-500"}`}
            >
              {characterCount}/500 characters
            </div>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-100">
        <button
          data-cy="submit-review"
          type="submit"
          disabled={loading || !comment.trim()}
          className={`
            w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium
            transition-all duration-200
            ${
              loading || !comment.trim()
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : existingRating
                  ? "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-sm hover:shadow"
                  : "bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white shadow-sm hover:shadow"
            }
          `}
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              {existingRating ? "Updating..." : "Submitting..."}
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              {existingRating ? "Update Review" : "Submit Review"}
            </>
          )}
        </button>

        {!comment.trim() && (
          <p className="text-center text-sm text-gray-500 mt-2">
            Please write a review before submitting
          </p>
        )}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border border-gray-200">
        <h5 className="text-sm font-medium text-gray-900 mb-2 flex items-center gap-2">
          <Star className="w-4 h-4 text-amber-500" />
          Tips for a helpful review
        </h5>
        <ul className="text-xs text-gray-600 space-y-1">
          <li className="flex items-start gap-2">
            <span className="text-gray-400">•</span>
            <span>Be specific about what you liked or didn't like</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gray-400">•</span>
            <span>
              Mention the property's location, amenities, and cleanliness
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gray-400">•</span>
            <span>Share your overall experience honestly</span>
          </li>
        </ul>
      </div>
    </form>
  );
};

export default RatingForm;
