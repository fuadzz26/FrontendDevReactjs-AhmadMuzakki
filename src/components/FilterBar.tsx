import React, { useState, useEffect } from "react";
import { getCategories } from "../service/restaurantService";
import type { Category } from "../types/Restaurant";
import type { Filters } from "../utils/helper";

import HighlightOffOutlinedIcon from "@mui/icons-material/HighlightOffOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

interface FilterBarProps {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onFilterChange,
}) => {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  const hasActiveFilter =
    filters.openNow ||
    filters.priceRange !== undefined ||
    filters.categoryId !== undefined;

  const inputStyle =
    "border-b border-gray-300 px-1 py-1 pr-16 text-gray-700 appearance-none focus:outline-none focus:border-blue-500";

  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-6">
      <div className="flex flex-wrap items-center gap-6">
        <span className="font-semibold text-gray-700">Filter By:</span>

        <label className="flex items-center gap-2 border-b border-gray-300 pb-1">
          <input
            type="checkbox"
            checked={filters.openNow ?? false}
            onChange={(e) =>
              onFilterChange({
                ...filters,
                openNow: e.target.checked,
              })
            }
          />
          <span className="text-gray-700">Open Now</span>
        </label>

        <div className="relative">
          <select
            value={filters.priceRange ?? ""}
            onChange={(e) =>
              onFilterChange({
                ...filters,
                priceRange:
                  (e.target.value as Filters["priceRange"]) || undefined,
              })
            }
            className={inputStyle}
          >
            <option value="">Price</option>
            <option value="low">Under 100k</option>
            <option value="medium">100k - 200k</option>
            <option value="high">Above 200k</option>
          </select>

          {filters.priceRange && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onFilterChange({
                  ...filters,
                  priceRange: undefined,
                });
              }}
                        className="absolute right-7 top-[45%] -translate-y-1/2 text-gray-400 hover:text-red-500"

            >
              <HighlightOffOutlinedIcon fontSize="small" />
            </button>
          )}

          <KeyboardArrowDownIcon
            fontSize="small"
            className="absolute right-1 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
        </div>

        <div className="relative">
          <select
            value={filters.categoryId ?? ""}
            onChange={(e) =>
              onFilterChange({
                ...filters,
                categoryId: e.target.value
                  ? Number(e.target.value)
                  : undefined,
              })
            }
            className={inputStyle}
          >
            <option value="">Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>

          {filters.categoryId && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onFilterChange({
                  ...filters,
                  categoryId: undefined,
                });
              }}
             className="absolute right-7 top-[45%] -translate-y-1/2 text-gray-400 hover:text-red-500"

            >
              <HighlightOffOutlinedIcon fontSize="small" />
            </button>
          )}

          <KeyboardArrowDownIcon
            fontSize="small"
            className="absolute right-1 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
        </div>

        <button
          disabled={!hasActiveFilter}
          onClick={() =>
            onFilterChange({
              openNow: false,
              priceRange: undefined,
              categoryId: undefined,
            })
          }
          className={`ml-auto px-4 py-2 rounded-md border transition
            ${
              hasActiveFilter
                ? "border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white"
                : "border-gray-300 text-gray-400 cursor-not-allowed"
            }`}
        >
          CLEAR ALL
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
