import React, { createContext, useContext, useEffect, useState } from 'react';
import { AppState, ProgressEntry, UserProfile, WeeklyPlan } from '../types';
import { generateShoppingList, generateWeeklyPlan } from '../utils/planGenerator';

interface AppContextType extends AppState {
  saveProfile: (profile: UserProfile) => void;
  generatePlan: () => void;
  updateMeal: (dayId: string, mealId: string, skipped: boolean) => void;
  toggleShoppingItem: (index: number) => void;
  addProgress: (entry: ProgressEntry) => void;
  resetApp: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('cardapio-ir-facil');
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      profile: null,
      currentPlan: null,
      progress: [],
      shoppingList: []
    };
  });

  useEffect(() => {
    localStorage.setItem('cardapio-ir-facil', JSON.stringify(state));
  }, [state]);

  const saveProfile = (profile: UserProfile) => {
    setState(prev => ({ ...prev, profile }));
  };

  const generatePlan = () => {
    if (!state.profile) return;
    const newPlan = generateWeeklyPlan(state.profile);
    const newShoppingList = generateShoppingList(newPlan);
    setState(prev => ({ ...prev, currentPlan: newPlan, shoppingList: newShoppingList }));
  };

  const updateMeal = (dayId: string, mealId: string, skipped: boolean) => {
    setState(prev => {
      if (!prev.currentPlan) return prev;
      const newPlan = { ...prev.currentPlan };
      const dayIndex = newPlan.days.findIndex(d => d.id === dayId);
      if (dayIndex === -1) return prev;
      
      const mealIndex = newPlan.days[dayIndex].meals.findIndex(m => m.id === mealId);
      if (mealIndex === -1) return prev;

      newPlan.days[dayIndex].meals[mealIndex].skipped = skipped;
      
      // Regenerate shopping list
      const newShoppingList = generateShoppingList(newPlan);

      return { ...prev, currentPlan: newPlan, shoppingList: newShoppingList };
    });
  };

  const toggleShoppingItem = (index: number) => {
    setState(prev => {
      const newList = [...prev.shoppingList];
      newList[index].checked = !newList[index].checked;
      return { ...prev, shoppingList: newList };
    });
  };

  const addProgress = (entry: ProgressEntry) => {
    setState(prev => ({ ...prev, progress: [...prev.progress, entry] }));
  };

  const resetApp = () => {
    setState({
      profile: null,
      currentPlan: null,
      progress: [],
      shoppingList: []
    });
  };

  return (
    <AppContext.Provider value={{ ...state, saveProfile, generatePlan, updateMeal, toggleShoppingItem, addProgress, resetApp }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
