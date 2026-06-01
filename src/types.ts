export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  badge?: string;
  features?: string[];
  benefits?: string[];
}

export interface Review {
  id: string;
  name: string;
  text: string;
  rating: number;
}

export interface Quote {
  id: string;
  text: string;
}
