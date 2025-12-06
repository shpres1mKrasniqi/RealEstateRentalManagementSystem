import React, { useEffect, useState } from "react";
import RatingForm from "../components/RatingForm";
import ReviewCard from "../components/ReviewCard";
import RatingSummary from "../components/RatingSummary";
import { authFetch } from "../api/authFetch";


const PropertyRatingSystem = ({ propertyId }) => {
  const [reviews, setReviews] = useState([]);
  const [summary, setSummary] = useState(null);
  const [myRating, setMyRating] = useState(null);

  const fetchReviews = async () => {
    const res = await authFetch(`/PropertyReview/property/${propertyId}`);
    const data = await res.json();
    setReviews(data);
  };

  const fetchSummary = async () => {
    const res = await authFetch(`/PropertyReview/property/${propertyId}/summaary`);
    const data = await res.json();
    setSummary(data);
  };

  const fetchMyRating = async () => {
    const res = await authFetch(`/PropertyReview/property/${propertyId}/check`);
    if (res.ok) {
      const data = await res.json();
      if (data.hasReviewed) {
        const myRes = await authFetch(`/PropertyReview/my-ratings`);
        const myData = await myRes.json();
        const myReview = myData.find(r => r.propertyId === propertyId);
        setMyRating(myReview);
      }
    }
  };

  useEffect(() => {
    fetchReviews();
    fetchSummary();
    fetchMyRating();
  }, [propertyId]);

  const handleRatingSaved = (savedReview) => {
    setMyRating(savedReview);
    fetchReviews();
    fetchSummary();
  };

  return (
    <div>
      <RatingSummary summary={summary} />
      <div className="mb-4">
        <h3 className="font-bold mb-2">{myRating ? "Edit Your Review" : "Submit Your Review"}</h3>
        <RatingForm propertyId={propertyId} existingRating={myRating} onRatingSaved={handleRatingSaved} />
      </div>

      <h3 className="font-bold mb-2">All Reviews</h3>
      {reviews.length ? reviews.map(r => (
        <ReviewCard key={r.id} review={r} />
      )) : <p>No reviews yet.</p>}
    </div>
  );
};

export default PropertyRatingSystem;
