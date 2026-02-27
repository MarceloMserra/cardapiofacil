import { v4 as uuidv4 } from 'uuid';
import { addDays, format } from 'date-fns';
import { DayPlan, Meal, Recipe, UserProfile, WeeklyPlan } from '../types';
import { recipes } from './recipes';

const shuffleArray = <T>(array: T[]): T[] => {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
};

export const generateWeeklyPlan = (profile: UserProfile, startDate: Date = new Date()): WeeklyPlan => {
  const { preferences } = profile;

  // Filter recipes based on preferences
  const validRecipes = recipes.filter(recipe => {
    if (!preferences.eatsMeat && recipe.tags.includes('meat')) return false;
    if (!preferences.eatsChicken && recipe.tags.includes('chicken')) return false;
    if (!preferences.eatsFish && recipe.tags.includes('fish')) return false;
    if (!preferences.eatsEggs && recipe.tags.includes('eggs')) return false;
    return true;
  });

  const breakfasts = validRecipes.filter(r => r.type.includes('breakfast'));
  const lunches = validRecipes.filter(r => r.type.includes('lunch'));
  const dinners = validRecipes.filter(r => r.type.includes('dinner'));
  const snacks = validRecipes.filter(r => r.type.includes('snack'));

  const days: DayPlan[] = [];
  const recipeCounts: Record<string, number> = {};

  const getRecipe = (pool: Recipe[]): Recipe => {
    if (pool.length === 0) {
      // Fallback if preferences are too strict
      return recipes[0];
    }

    // Try to find a recipe used < 2 times
    const shuffled = shuffleArray(pool);
    for (const r of shuffled) {
      if ((recipeCounts[r.id] || 0) < 2) {
        recipeCounts[r.id] = (recipeCounts[r.id] || 0) + 1;
        return r;
      }
    }

    // If all used >= 2 times, just pick random
    const random = shuffled[0];
    recipeCounts[random.id] = (recipeCounts[random.id] || 0) + 1;
    return random;
  };

  for (let i = 0; i < 7; i++) {
    const currentDate = addDays(startDate, i);

    const breakfast = getRecipe(breakfasts);
    const lunch = getRecipe(lunches);
    const dinner = getRecipe(dinners);
    const snack = getRecipe(snacks);

    const meals: Meal[] = [
      { id: uuidv4(), type: 'breakfast', recipe: breakfast },
      { id: uuidv4(), type: 'lunch', recipe: lunch },
      { id: uuidv4(), type: 'dinner', recipe: dinner },
      { id: uuidv4(), type: 'snack', recipe: snack, skipped: false }
    ];

    days.push({
      id: uuidv4(),
      date: format(currentDate, 'yyyy-MM-dd'),
      meals
    });
  }

  return {
    id: uuidv4(),
    startDate: format(startDate, 'yyyy-MM-dd'),
    days
  };
};

export const generateShoppingList = (plan: WeeklyPlan) => {
  const list: Record<string, { amount: number; unit: string; category: string }> = {};

  plan.days.forEach(day => {
    day.meals.forEach(meal => {
      if (meal.skipped) return;

      meal.recipe.ingredients.forEach(ing => {
        const key = `${ing.name}|${ing.unit}`;
        if (!list[key]) {
          list[key] = { amount: 0, unit: ing.unit, category: ing.category };
        }
        list[key].amount += ing.amount;
      });
    });
  });

  return Object.entries(list).map(([key, data]) => {
    const [name] = key.split('|');
    return {
      ingredient: {
        name,
        amount: data.amount,
        unit: data.unit,
        category: data.category as any
      },
      checked: false
    };
  });
};

export const generateSingleDayPlan = (profile: UserProfile, dateStr: string): DayPlan => {
  const { preferences } = profile;
  const validRecipes = recipes.filter(recipe => {
    if (!preferences.eatsMeat && recipe.tags.includes('meat')) return false;
    if (!preferences.eatsChicken && recipe.tags.includes('chicken')) return false;
    if (!preferences.eatsFish && recipe.tags.includes('fish')) return false;
    if (!preferences.eatsEggs && recipe.tags.includes('eggs')) return false;
    return true;
  });

  const breakfasts = validRecipes.filter(r => r.type.includes('breakfast'));
  const lunches = validRecipes.filter(r => r.type.includes('lunch'));
  const dinners = validRecipes.filter(r => r.type.includes('dinner'));
  const snacks = validRecipes.filter(r => r.type.includes('snack'));

  const getRecipe = (pool: Recipe[]): Recipe => {
    if (pool.length === 0) return recipes[0];
    return shuffleArray(pool)[0];
  };

  return {
    id: uuidv4(),
    date: dateStr,
    meals: [
      { id: uuidv4(), type: 'breakfast', recipe: getRecipe(breakfasts) },
      { id: uuidv4(), type: 'lunch', recipe: getRecipe(lunches) },
      { id: uuidv4(), type: 'dinner', recipe: getRecipe(dinners) },
      { id: uuidv4(), type: 'snack', recipe: getRecipe(snacks), skipped: false }
    ]
  };
};
