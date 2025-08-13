export interface User {
  id: string;
  name: string;
  email: string;
  dailyCalorieGoal: number;
  dietaryPreferences: string[];
  allergies: string[];
  weightGoal: 'maintain' | 'lose' | 'gain';
}

export interface Food {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  sugar?: number;
}

export interface LoggedFood extends Food {
  quantity: number;
  unit: string;
  loggedAt: Date;
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  ingredients: Array<{
    item: string;
    quantity: number;
    unit: string;
  }>;
  instructions: string[];
  prepTime: number;
  cookTime: number;
  servings: number;
  tags: string[];
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  imageUrl?: string;
}

export interface MealPlan {
  id: string;
  date: Date;
  breakfast?: Recipe;
  lunch?: Recipe;
  dinner?: Recipe;
  snacks: Recipe[];
}

export interface GroceryItem {
  id: string;
  name: string;
  quantity: string;
  category: string;
  checked: boolean;
}
