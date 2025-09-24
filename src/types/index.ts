export interface Recipe {
  id: string;
  title: string;
  image: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  prepTime: number;
  cookTime: number;
  servings: number;
  rating: number;
  reviews: number;
  ingredients: string[];
  instructions: string[];
  cuisine: string;
  course: string;
  pairings: string[];
  tags: string[];
  author: string;
  authorAvatar: string;
  createdAt: string;
}

export interface Cocktail {
  id: string;
  name: string;
  image: string;
  type: string;
  alcoholContent: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  prepTime: number;
  rating: number;
  reviews: number;
  ingredients: { name: string; amount: string; unit: string }[];
  instructions: string[];
  garnish: string;
  glassType: string;
  foodPairings: string[];
  tags: string[];
  author: string;
  authorAvatar: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  badges: string[];
  points: number;
  savedRecipes: string[];
  savedCocktails: string[];
  preferences: {
    cuisines: string[];
    dietary: string[];
    spiceLevel: number;
    sweetness: number;
    alcohol: boolean;
  };
}

export interface FilterOptions {
  cuisine: string[];
  difficulty: string[];
  prepTime: string[];
  course: string[];
  dietary: string[];
}