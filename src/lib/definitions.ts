export type Category = 'Vin & Spiritueux Premium' | 'Produits Biologiques & Sains' | 'Épicerie Fine & Premium';

export type Product = {
  id: string;
  name: string;
  description: string;
  imageId: string;
  category: Category;
  certifications: string[];
  orderVolume: string;
  positioning: string[];
};

export type Partner = {
  id: string;
  name: string;
  description: string;
  logoId: string;
};
