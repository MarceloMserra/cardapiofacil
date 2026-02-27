export type ActivityLevel = 'sedentary' | 'light' | 'moderate';
export type Budget = 'low' | 'medium';
export type TimeAvailable = 10 | 20 | 30;
export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface UserPreferences {
  eatsMeat: boolean;
  eatsChicken: boolean;
  eatsEggs: boolean;
  eatsFish: boolean;
  allergies: string[];
  budget: Budget;
  timeAvailable: TimeAvailable;
  equipment: {
    stove: boolean;
    airfryer: boolean;
    microwave: boolean;
  };
  coffeeWithSugar: boolean;
  coffeeSugarAmount: number; // in teaspoons
  allowBread: boolean;
}

export interface UserProfile {
  height: number;
  weight: number;
  waist: number;
  activityLevel: ActivityLevel;
  preferences: UserPreferences;
}

export interface Ingredient {
  name: string;
  amount: number;
  unit: string;
  category: 'proteins' | 'carbs' | 'vegetables' | 'fruits' | 'seasonings' | 'others';
}

export interface Recipe {
  id: string;
  name: string;
  type: MealType[];
  ingredients: Ingredient[];
  instructions: string[];
  prepTime: number;
  servings: number;
  batchPrep?: string;
  metabolicReason: string;
  replacements?: Record<string, string>;
  tags: string[]; // e.g., 'no-meat', 'no-fish', 'batch-friendly'
}

export interface Meal {
  id: string;
  type: MealType;
  recipe: Recipe;
  skipped?: boolean;
}

export interface DayPlan {
  id: string;
  date: string;
  meals: Meal[];
}

export interface WeeklyPlan {
  id: string;
  startDate: string;
  days: DayPlan[];
}

export interface ProgressEntry {
  id: string;
  date: string;
  weight: number;
  waist: number;
  energy?: number; // 1-5
  libido?: number; // 1-5
}

export interface AppState {
  profile: UserProfile | null;
  currentPlan: WeeklyPlan | null;
  progress: ProgressEntry[];
  shoppingList: {
    ingredient: Ingredient;
    checked: boolean;
  }[];
}
