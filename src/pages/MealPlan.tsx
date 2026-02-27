import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Link } from 'react-router-dom';
import { RefreshCw, CheckCircle2, Circle, Printer } from 'lucide-react';

const MealPlan: React.FC = () => {
  const { currentPlan, generatePlan, updateMeal, regenerateDayPlan } = useApp();
  const [selectedDayId, setSelectedDayId] = useState<string | null>(
    currentPlan?.days[0]?.id || null
  );

  if (!currentPlan) {
    return <div>Nenhum cardápio gerado.</div>;
  }

  const selectedDay = currentPlan.days.find(d => d.id === selectedDayId) || currentPlan.days[0];

  const handleRegenerate = () => {
    if (window.confirm('Deseja regerar a semana toda? Isso mudará a lista de compras.')) {
      generatePlan();
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Cardápio da Semana</h2>
        <div className="flex gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 text-sm font-medium text-gray-600 bg-gray-100 px-3 py-2 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <Printer size={16} />
          </button>
          <button
            onClick={handleRegenerate}
            className="flex items-center gap-2 text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-2 rounded-lg hover:bg-emerald-100 transition-colors"
          >
            <RefreshCw size={16} />
            <span>Refazer Semana</span>
          </button>
        </div>
      </div>

      <div className="flex overflow-x-auto pb-4 gap-3 snap-x no-scrollbar">
        {currentPlan.days.map((day, index) => {
          const date = parseISO(day.date);
          const isSelected = day.id === selectedDayId;

          return (
            <button
              key={day.id}
              onClick={() => setSelectedDayId(day.id)}
              className={`snap-center shrink-0 flex flex-col items-center justify-center w-16 h-20 rounded-2xl border transition-all ${isSelected
                  ? 'bg-emerald-600 border-emerald-600 text-white shadow-md scale-105'
                  : 'bg-white border-gray-200 text-gray-500 hover:border-emerald-300'
                }`}
            >
              <span className="text-xs font-medium uppercase tracking-wider mb-1">
                {format(date, 'EEE', { locale: ptBR })}
              </span>
              <span className={`text-xl font-bold ${isSelected ? 'text-white' : 'text-gray-800'}`}>
                {format(date, 'dd')}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex justify-between items-center mt-6 mb-4">
        <h3 className="text-xl font-bold text-gray-800">
          Refeições do Dia
        </h3>
        <button
          onClick={() => {
            if (window.confirm('Deseja regerar as refeições deste dia? Isso atualizará a lista de compras.')) {
              regenerateDayPlan(selectedDay.id);
            }
          }}
          className="flex items-center gap-2 text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-2 rounded-lg hover:bg-emerald-100 transition-colors"
        >
          <RefreshCw size={16} />
          <span>Refazer Dia</span>
        </button>
      </div>

      <div className="space-y-4">
        {selectedDay.meals.map(meal => (
          <div key={meal.id} className={`bg-white rounded-3xl p-5 shadow-sm border transition-all ${meal.skipped ? 'opacity-60 border-gray-200' : 'border-gray-100'}`}>
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block mb-1">
                  {meal.type === 'breakfast' ? 'Café da Manhã' : meal.type === 'lunch' ? 'Almoço' : meal.type === 'dinner' ? 'Jantar' : 'Lanche (Opcional)'}
                </span>
                <h3 className={`font-bold text-lg ${meal.skipped ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                  {meal.recipe.name}
                </h3>
              </div>
              {meal.type === 'snack' && (
                <button
                  onClick={() => updateMeal(selectedDay.id, meal.id, !meal.skipped)}
                  className="text-gray-400 hover:text-emerald-600 transition-colors"
                >
                  {meal.skipped ? <Circle size={24} /> : <CheckCircle2 size={24} className="text-emerald-500" />}
                </button>
              )}
            </div>

            <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                {meal.recipe.prepTime} min
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                {meal.recipe.servings} porção
              </span>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4 mb-4 border border-gray-100">
              <p className="text-sm text-gray-600 italic">
                "{meal.recipe.metabolicReason}"
              </p>
            </div>

            <div className="flex justify-end">
              <Link
                to={`/recipe/${meal.recipe.id}`}
                className="bg-gray-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-gray-800 transition-colors"
              >
                Ver Receita
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MealPlan;
