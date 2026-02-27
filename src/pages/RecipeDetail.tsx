import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Users, Flame, Info } from 'lucide-react';
import { recipes } from '../utils/recipes';

const RecipeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const recipe = recipes.find(r => r.id === id);

  if (!recipe) {
    return <div>Receita não encontrada.</div>;
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-800 mb-6 transition-colors"
      >
        <ArrowLeft size={20} />
        <span className="font-medium">Voltar</span>
      </button>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4 leading-tight">
          {recipe.name}
        </h1>

        <div className="flex flex-wrap gap-4 mb-6">
          <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-xl border border-gray-100">
            <Clock size={18} className="text-amber-500" />
            <span className="text-sm font-medium text-gray-700">{recipe.prepTime} min</span>
          </div>
          <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-xl border border-gray-100">
            <Users size={18} className="text-blue-500" />
            <span className="text-sm font-medium text-gray-700">{recipe.servings} porção</span>
          </div>
        </div>

        <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100 mb-8 flex gap-3">
          <Flame size={24} className="text-emerald-500 shrink-0" />
          <p className="text-sm text-emerald-800 font-medium leading-relaxed">
            {recipe.metabolicReason}
          </p>
        </div>

        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs text-gray-500">1</span>
            Ingredientes
          </h2>
          <ul className="space-y-3">
            {recipe.ingredients.map((ing, idx) => (
              <li key={idx} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <span className="text-gray-800 font-medium">{ing.name}</span>
                <span className="text-gray-500 text-sm bg-gray-100 px-2 py-1 rounded-lg">
                  {ing.amount} {ing.unit}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs text-gray-500">2</span>
            Modo de Preparo
          </h2>
          <ol className="space-y-4">
            {recipe.instructions.map((step, idx) => (
              <li key={idx} className="flex gap-4">
                <span className="text-emerald-500 font-bold mt-0.5">{idx + 1}.</span>
                <span className="text-gray-700 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {recipe.batchPrep && (
          <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100 flex gap-3">
            <Info size={24} className="text-blue-500 shrink-0" />
            <div>
              <h3 className="font-bold text-blue-900 mb-1">Dica de Marmita</h3>
              <p className="text-sm text-blue-800 leading-relaxed">
                {recipe.batchPrep}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeDetail;
