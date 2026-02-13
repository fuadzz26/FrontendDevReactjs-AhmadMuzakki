
export interface Category {
  id: number;
  name: string;
}

export interface PriceRange {
  lowest: number;
  highest: number;
}

export interface OpeningHours {
  open: string;
  close: string;
}

export interface Location {
  lat: number;
  lng: number;
}

export interface Restaurant {
  id: number;
  userId: number;
  name: string;
  rating: number;
  price: PriceRange;
  openingHours: OpeningHours;
  categoryIds: number[];
  location: Location;
  photos: string[];
}

export interface Review {
  id: number;
  restaurantId: number;
  name: string;
  rating: number;
  text: string;
}
