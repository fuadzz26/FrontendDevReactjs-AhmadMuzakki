import React, { useState, useEffect } from "react";

import RestaurantCard from "../components/RestaurantCard";
import FilterBar from "../components/FilterBar";

import { getCategories, getRestaurants } from "../service/restaurantService";

import type { Category, Restaurant } from "../types/Restaurant";
import { filterRestaurants, type Filters } from "../utils/helper";

const Main: React.FC = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [displayCount, setDisplayCount] = useState(8);
  const [categories, setCategories] =useState<Category[]>([])

  const [filters, setFilters] = useState<Filters>({
    openNow: false,
    priceRange: undefined,
    categoryId: undefined,
  });

  useEffect(() => {
    loadRestaurants();
    loadCategories()
  }, []);

  useEffect(() => {
    const filtered = filterRestaurants(restaurants, filters);
    setFilteredRestaurants(filtered);
  }, [restaurants, filters]);

  const loadRestaurants = async (): Promise<void> => {
    setLoading(true);
    try {
      const data = await getRestaurants();
      setRestaurants(data);
    } catch (error) {
      console.error("Error loading restaurants:", error);
    } finally {
      setLoading(false);
    }
  };
 const loadCategories = async (): Promise<void> => {
    setLoading(true);
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      console.error("Error loading restaurants:", error);
    } finally {
      setLoading(false);
    }
  };
const handleFilterChange = async (newFilters: Filters): Promise<void> => {
  setFilters(newFilters);
  setDisplayCount(8);

  if (newFilters.categoryId !== filters.categoryId) {
    setLoading(true);
    try {
      const data = await getRestaurants(newFilters.categoryId);
      setRestaurants(data);
    } catch (error) {
      console.error("Error loading restaurants:", error);
    } finally {
      setLoading(false);
    }
  }
};


  const handleLoadMore = (): void => {
    setDisplayCount((prev) => prev + 8);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-800">Restaurants</h1>
          <p className="text-gray-600 mt-2">
            Discover the best restaurants around you.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <FilterBar filters={filters} onFilterChange={handleFilterChange} />

        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          All Restaurants
        </h2>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900"></div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredRestaurants
                .slice(0, displayCount)
                .map((restaurant) => (
                  <RestaurantCard
                    key={restaurant.id}
                    restaurant={restaurant}
                    categoryMap={categories}
                  />
                ))}
            </div>

            {filteredRestaurants.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">
                  No restaurants found matching your filters.
                </p>
              </div>
            )}

            {filteredRestaurants.length > displayCount && (
              <div className="text-center mt-8">
                <button
                  onClick={handleLoadMore}
                  className="px-8 py-3 border-2 border-blue-900 text-blue-900 rounded-md hover:bg-blue-900 hover:text-white transition-colors font-semibold"
                >
                  LOAD MORE
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Main;
