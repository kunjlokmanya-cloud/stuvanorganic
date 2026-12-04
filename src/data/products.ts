export type Product = {
  name: string;
  category: string;
  description: string;
  image?: string;
  benefits?: string[];
  specifications?: Record<string, string>;
  packaging?: string[];
  sizes?: string[];
};

// Intentionally empty until STUVAN supplies and approves catalogue information.
export const products: Product[] = [];
