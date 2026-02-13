import React from "react";
import type { Review } from "../types/Restaurant";
import StarIcon from "@mui/icons-material/Star";

interface ReviewCardProps {
  review: Review;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  const getInitial = (name: string): string => {
    return name.charAt(0).toUpperCase();
  };

  const getAvatarColor = (name: string): string => {
    const colors = [
      "bg-blue-500",
      "bg-green-500",
      "bg-purple-500",
      "bg-pink-500",
      "bg-yellow-500",
    ];
    return colors[name.length % colors.length];
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <div className="flex items-start gap-4">
        <div
          className={`w-12 h-12 rounded-full ${getAvatarColor(
            review.name
          )} flex items-center justify-center text-white font-bold text-xl`}
        >
          {getInitial(review.name)}
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-gray-800">{review.name}</h4>

            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <StarIcon
                  key={i}
                  fontSize="small"
                  className={
                    i < review.rating
                      ? "text-yellow-400"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>
          </div>

          <p className="text-gray-600">{review.text}</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
