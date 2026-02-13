import React from "react";
import { useNavigate } from "react-router-dom";
import StarIcon from "@mui/icons-material/Star";
import StarHalfIcon from "@mui/icons-material/StarHalf";
import StarBorderIcon from "@mui/icons-material/StarBorder";

import type { Category, Restaurant } from "../types/Restaurant";
import { formatPrice, isRestaurantOpen } from "../utils/helper";

interface RestaurantCardProps {
  restaurant: Restaurant;
  categoryMap: Category[];
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({
  restaurant,
  categoryMap,
}) => {
  const navigate = useNavigate();
  const isOpen = isRestaurantOpen(restaurant.openingHours);

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <StarIcon key={i} fontSize="small" className="text-yellow-400" />
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <StarHalfIcon key={i} fontSize="small" className="text-yellow-400" />
        );
      } else {
        stars.push(
          <StarBorderIcon key={i} fontSize="small" className="text-gray-300" />
        );
      }
    }

    return stars;
  };

  const categories = restaurant.categoryIds
    .map((id) => categoryMap.find((c) => c.id === id)?.name)
    .filter(Boolean);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <img
          src={restaurant.photos[0]}
          alt={restaurant.name}
          className="w-full h-48 object-cover"
        />
      </div>

      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 truncate">
          {restaurant.name}
        </h3>

        <p className="text-sm text-gray-500 mb-2 truncate">
          {categories.join(" • ")}
        </p>

        <div className="flex items-center mb-2">
          <div className="flex mr-2">{renderStars(restaurant.rating)}</div>
          <span className="text-gray-600 text-sm">
            {restaurant.rating}
          </span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <p className="text-gray-600 text-sm font-medium">
            {formatPrice(restaurant.price.lowest)} -{" "}
            {formatPrice(restaurant.price.highest)}
          </p>

          <div className="flex items-center text-sm font-semibold">
            <span
              className={`w-2 h-2 rounded-full mr-2 ${
                isOpen ? "bg-green-500" : "bg-red-500"
              }`}
            />
            <span className={isOpen ? "text-green-600" : "text-red-600"}>
              {isOpen ? "Open" : "Closed"}
            </span>
          </div>
        </div>

        <button
          onClick={() => navigate(`/restaurant/${restaurant.id}`)}
          className="w-full bg-blue-900 text-white py-2 rounded-md hover:bg-blue-800 transition-colors font-semibold"
        >
          LEARN MORE
        </button>
      </div>
    </div>
  );
};

export default RestaurantCard;
