// utils/helpers.ts

import type { Restaurant } from "../types/Restaurant";

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price);
};
export interface Filters {
  openNow?: boolean;
  priceRange?: "low" | "medium" | "high";
  categoryId?: number;
}

export const isRestaurantOpen = (openingHours: { open: string; close: string }): boolean => {
  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();
  
  const [openHour, openMin] = openingHours.open.split(':').map(Number);
  const [closeHour, closeMin] = openingHours.close.split(':').map(Number);
  
  const openTime = openHour * 60 + openMin;
  const closeTime = closeHour * 60 + closeMin;
  
  return currentTime >= openTime && currentTime <= closeTime;
};

export const filterRestaurants = (restaurants: Restaurant[], filters: Filters): Restaurant[] => {
  return restaurants.filter(restaurant => {
    if (filters.openNow && !isRestaurantOpen(restaurant.openingHours)) {
      return false;
    }
    
    if (filters.priceRange) {
      const avgPrice = (restaurant.price.lowest + restaurant.price.highest) / 2;
      if (filters.priceRange === 'low' && avgPrice > 100000) return false;
      if (filters.priceRange === 'medium' && (avgPrice <= 100000 || avgPrice > 200000)) return false;
      if (filters.priceRange === 'high' && avgPrice <= 200000) return false;
    }
    
    if (filters.categoryId && !restaurant.categoryIds.includes(filters.categoryId)) {
      return false;
    }
    
    return true;
  });
};