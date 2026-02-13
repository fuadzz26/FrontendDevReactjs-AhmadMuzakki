
import api from "../api";
import type { Category, Restaurant, Review } from "../types/Restaurant";



export const getRestaurants = async (
  categoryId?: number
): Promise<Restaurant[]> => {
  if (categoryId) {
    const res = await api.get<Restaurant[]>(
      `/restaurants?categoryIds_like=${categoryId}`
    );
    return res.data;
  }

  const res = await api.get<Restaurant[]>("/restaurants");
  return res.data;
};


export const getRestaurantById = async (
  id: number
): Promise<Restaurant> => {
  const res = await api.get<Restaurant>(`/restaurants/${id}`);
  return res.data;
};


export const getCategories = async (): Promise<Category[]> => {
  const res = await api.get<Category[]>("/categories");
  return res.data;
};

export const getCategoryById = async (
  id: number
): Promise<Category> => {
  const res = await api.get<Category>(`/categories/${id}`);
  return res.data;
};


export const getReviewsByRestaurantId = async (
  restaurantId: number
): Promise<Review[]> => {
  const res = await api.get<Review[]>("/reviews");

  return res.data.filter(
    r => r.restaurantId === restaurantId
  );
};

