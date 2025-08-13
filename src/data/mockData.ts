import { Recipe, Food, User } from '../types';

export const mockUser: User = {
  id: '1',
  name: 'Alex Johnson',
  email: 'alex@example.com',
  dailyCalorieGoal: 2000,
  dietaryPreferences: ['vegetarian'],
  allergies: ['nuts'],
  weightGoal: 'lose'
};

export const mockFoods: Food[] = [
  {
    id: '1',
    name: 'Banana',
    calories: 105,
    protein: 1.3,
    carbs: 27,
    fat: 0.4,
    fiber: 3.1,
    sugar: 14.4
  },
  {
    id: '2',
    name: 'Chicken Breast',
    calories: 165,
    protein: 31,
    carbs: 0,
    fat: 3.6,
    fiber: 0,
    sugar: 0
  },
  {
    id: '3',
    name: 'Brown Rice',
    calories: 216,
    protein: 5,
    carbs: 45,
    fat: 1.8,
    fiber: 3.5,
    sugar: 0.7
  },
  {
    id: '4',
    name: 'Avocado',
    calories: 234,
    protein: 2.9,
    carbs: 12,
    fat: 21,
    fiber: 10,
    sugar: 1
  },
  {
    id: '5',
    name: 'Greek Yogurt',
    calories: 100,
    protein: 17,
    carbs: 6,
    fat: 0.7,
    fiber: 0,
    sugar: 6
  }
];

export const mockRecipes: Recipe[] = [
  {
    id: '1',
    name: 'Vegetarian Buddha Bowl',
    description: 'A nutritious bowl packed with fresh vegetables, quinoa, and tahini dressing',
    ingredients: [
      { item: 'Quinoa', quantity: 1, unit: 'cup' },
      { item: 'Sweet potato', quantity: 1, unit: 'medium' },
      { item: 'Chickpeas', quantity: 0.5, unit: 'cup' },
      { item: 'Spinach', quantity: 2, unit: 'cups' },
      { item: 'Avocado', quantity: 0.5, unit: 'piece' }
    ],
    instructions: [
      'Cook quinoa according to package instructions',
      'Roast diced sweet potato at 400°F for 25 minutes',
      'Sauté chickpeas with spices for 5 minutes',
      'Assemble bowl with quinoa, vegetables, and toppings'
    ],
    prepTime: 15,
    cookTime: 30,
    servings: 2,
    tags: ['vegetarian', 'healthy', 'bowl'],
    nutrition: {
      calories: 450,
      protein: 18,
      carbs: 65,
      fat: 15
    },
    imageUrl: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200?text=Buddha+Bowl'
  },
  {
    id: '2',
    name: 'Grilled Salmon with Asparagus',
    description: 'Heart-healthy salmon with roasted asparagus and lemon',
    ingredients: [
      { item: 'Salmon fillet', quantity: 6, unit: 'oz' },
      { item: 'Asparagus', quantity: 1, unit: 'bunch' },
      { item: 'Lemon', quantity: 1, unit: 'piece' },
      { item: 'Olive oil', quantity: 2, unit: 'tbsp' }
    ],
    instructions: [
      'Preheat grill to medium-high heat',
      'Season salmon with salt, pepper, and lemon',
      'Grill salmon for 4-5 minutes per side',
      'Roast asparagus with olive oil for 12 minutes'
    ],
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    tags: ['protein', 'low-carb', 'healthy'],
    nutrition: {
      calories: 380,
      protein: 35,
      carbs: 8,
      fat: 22
    },
    imageUrl: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200?text=Grilled+Salmon'
  },
  {
    id: '3',
    name: 'Overnight Oats',
    description: 'Creamy overnight oats with berries and nuts',
    ingredients: [
      { item: 'Rolled oats', quantity: 0.5, unit: 'cup' },
      { item: 'Milk', quantity: 0.5, unit: 'cup' },
      { item: 'Greek yogurt', quantity: 2, unit: 'tbsp' },
      { item: 'Berries', quantity: 0.25, unit: 'cup' },
      { item: 'Honey', quantity: 1, unit: 'tbsp' }
    ],
    instructions: [
      'Mix oats, milk, and yogurt in a jar',
      'Add honey and stir well',
      'Refrigerate overnight',
      'Top with berries before serving'
    ],
    prepTime: 5,
    cookTime: 0,
    servings: 1,
    tags: ['breakfast', 'easy', 'make-ahead'],
    nutrition: {
      calories: 320,
      protein: 15,
      carbs: 55,
      fat: 6
    },
    imageUrl: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200?text=Overnight+Oats'
  }
];

export const generateMockTips = (): string[] => [
  'Drink a glass of water before each meal to help with portion control.',
  'Prep your vegetables on Sunday to save time during the week.',
  'Include protein in every meal to help maintain stable blood sugar.',
  'Try eating slowly and mindfully to improve digestion.',
  'Aim for colorful plates - different colors provide different nutrients.',
  'Keep healthy snacks visible and unhealthy ones out of sight.',
  'Plan your meals in advance to avoid impulse food choices.',
  'Include fiber-rich foods to help you feel fuller longer.'
];
