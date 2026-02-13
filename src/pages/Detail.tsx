import React, { useState, useEffect, type JSX } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
  getRestaurantById,
  getReviewsByRestaurantId,
  getCategories,
} from "../service/restaurantService";


import MapView from "../components/MapView";
import ReviewCard from "../components/ReviewCard";

import type { Category, Restaurant, Review } from "../types/Restaurant";
import { formatPrice, isRestaurantOpen } from "../utils/helper";
import GalleryModal from "../components/GalleryModal";

const Detail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [categoryMap, setCategoryMap] = useState<Record<number, string>>({});
  const [loading, setLoading] = useState(true);
  const [showGallery, setShowGallery] = useState(false);

  useEffect(() => {
    loadRestaurantDetails();
  }, [id]);

  const loadRestaurantDetails = async (): Promise<void> => {
    if (!id) return;

    const restaurantId = Number(id);

    setLoading(true);

    try {
      const [restaurantData, reviewsData, categories] =
        await Promise.all([
          getRestaurantById(restaurantId),
          getReviewsByRestaurantId(restaurantId),
          getCategories(),
        ]);

      const map: Record<number, string> = {};
      categories.forEach((c: Category) => {
        map[c.id] = c.name;
      });

      setRestaurant(restaurantData || null);
      setReviews(reviewsData);
      setCategoryMap(map);
    } catch (error) {
      console.error("Error loading restaurant details:", error);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating: number): JSX.Element[] => {
    const stars: JSX.Element[] = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <span key={i} className="text-yellow-400 text-xl">
            ★
          </span>
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <span key={i} className="text-yellow-400 text-xl">
            ☆
          </span>
        );
      } else {
        stars.push(
          <span key={i} className="text-gray-300 text-xl">
            ☆
          </span>
        );
      }
    }
    return stars;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900"></div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Restaurant not found
        </h2>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-2 bg-blue-900 text-white rounded-md hover:bg-blue-800"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const isOpen = isRestaurantOpen(restaurant.openingHours);

  const categories = restaurant.categoryIds
    .map((id) => categoryMap[id])
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <button
            onClick={() => navigate("/")}
            className="text-blue-600 hover:text-blue-800 mb-4 flex items-center"
          >
            <span className="mr-2">←</span> Back to Restaurants
          </button>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                {restaurant.name}
              </h1>

              <div className="flex items-center mt-2">
                <div className="flex mr-2">
                  {renderStars(restaurant.rating)}
                </div>
                <span className="text-gray-600 font-semibold">
                  {restaurant.rating}
                </span>
              </div>
            </div>

            <div className="flex items-center font-semibold text-lg">
  <span
    className={`w-4 h-4 rounded-full mr-2 ${
      isOpen ? "bg-green-500" : "bg-red-500"
    }`}
  />
  <span className={isOpen ? "text-green-600" : "text-red-600"}>
    {isOpen ? "Open" : "Closed"}
  </span>
</div>

          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-6">
          {restaurant.photos.length === 1 && (
            <img
              src={restaurant.photos[0]}
              className="w-full h-80 object-cover rounded-lg shadow-md"
            />
          )}

          {restaurant.photos.length === 2 && (
            <div className="grid grid-cols-2 gap-4">
              {restaurant.photos.map((photo, index) => (
                <img
                  key={index}
                  src={photo}
                  className="w-full h-80 object-cover rounded-lg shadow-md"
                />
              ))}
            </div>
          )}

          {restaurant.photos.length >= 3 && (
            <div className="grid grid-cols-3 gap-4">
              <img
                src={restaurant.photos[0]}
                className="col-span-2 w-full h-[420px] object-cover rounded-lg shadow-md"
              />

              <div className="grid grid-rows-2 gap-4 h-[420px]">
                <img
                  src={restaurant.photos[1]}
                  className="w-full h-full object-cover rounded-lg shadow-md"
                />

                <div
                  className="relative cursor-pointer"
                  onClick={() => setShowGallery(true)}
                >
                  <img
                    src={restaurant.photos[2]}
                    className="w-full h-full object-cover rounded-lg shadow-md"
                  />

                  {restaurant.photos.length > 3 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-lg">
                      <span className="text-white font-semibold text-lg">
                        +{restaurant.photos.length - 2} lainnya
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>


        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Categories</h3>
              <p className="text-gray-600">{categories.join(", ")}</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Price Range</h3>
              <p className="text-gray-600">
                {formatPrice(restaurant.price.lowest)} -{" "}
                {formatPrice(restaurant.price.highest)}
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-700 mb-2">
                Opening Hours
              </h3>
              <p className="text-gray-600">
                {restaurant.openingHours.open} -{" "}
                {restaurant.openingHours.close}
              </p>
            </div>
          </div>
        </div>

        <MapView location={restaurant.location} name={restaurant.name} />

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Reviews ({reviews.length})
          </h2>

          {reviews.length === 0 ? (
            <p className="text-gray-600">No reviews yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          )}
        </div>
      </div>
      {showGallery && (
        <GalleryModal
          photos={restaurant.photos}
          onClose={() => setShowGallery(false)}
        />
      )}

    </div>

  );
};

export default Detail;
