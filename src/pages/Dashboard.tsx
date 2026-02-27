import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { Calendar, ShoppingCart, Activity, Flame } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { profile, currentPlan } = useApp();

  if (!profile || !currentPlan) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Bem-vindo!</h2>
        <p className="text-gray-500 mb-8">Você ainda não tem um cardápio configurado.</p>
        <Link to="/onboarding" className="bg-emerald-600 text-white px-8 py-4 rounded-xl font-bold shadow-md hover:bg-emerald-700 transition-colors">
          Começar Agora
        </Link>
      </div>
    );
  }

  const today = new Date().toISOString().split('T')[0];
  const todayPlan = currentPlan.days.find(d => d.date === today) || currentPlan.days[0];

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-6 text-white shadow-lg">
        <h2 className="text-2xl font-bold mb-1">Olá!</h2>
        <p className="text-emerald-50 opacity-90 mb-6">Seu objetivo: Reduzir a insulina e queimar gordura visceral.</p>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 flex flex-col items-center justify-center">
            <span className="text-xs font-medium uppercase tracking-wider opacity-80 mb-1">Peso Atual</span>
            <span className="text-2xl font-bold">{profile.weight} kg</span>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 flex flex-col items-center justify-center">
            <span className="text-xs font-medium uppercase tracking-wider opacity-80 mb-1">Cintura</span>
            <span className="text-2xl font-bold">{profile.waist} cm</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <Calendar className="text-emerald-500" size={20} />
            Cardápio de Hoje
          </h3>
          <Link to="/plan" className="text-sm font-medium text-emerald-600 hover:underline">Ver semana</Link>
        </div>
        
        <div className="space-y-3">
          {todayPlan.meals.map(meal => (
            <div key={meal.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl border border-gray-100">
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  {meal.type === 'breakfast' ? 'Café da Manhã' : meal.type === 'lunch' ? 'Almoço' : meal.type === 'dinner' ? 'Jantar' : 'Lanche'}
                </span>
                <span className="font-medium text-gray-800 line-clamp-1">{meal.recipe.name}</span>
              </div>
              <Link to={`/recipe/${meal.recipe.id}`} className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-600 hover:bg-gray-50">
                Ver
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Link to="/shopping" className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-3">
            <ShoppingCart size={24} />
          </div>
          <span className="font-bold text-gray-800">Lista de Compras</span>
          <span className="text-xs text-gray-500 mt-1">Ingredientes baratos</span>
        </Link>
        
        <Link to="/progress" className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-purple-50 text-purple-500 rounded-full flex items-center justify-center mb-3">
            <Activity size={24} />
          </div>
          <span className="font-bold text-gray-800">Evolução</span>
          <span className="text-xs text-gray-500 mt-1">Acompanhe medidas</span>
        </Link>
      </div>

      <div className="bg-amber-50 rounded-3xl p-5 border border-amber-100 flex items-start gap-4">
        <div className="bg-amber-100 p-2 rounded-xl text-amber-600 shrink-0">
          <Flame size={24} />
        </div>
        <div>
          <h4 className="font-bold text-amber-800 mb-1">Dica Metabólica</h4>
          <p className="text-sm text-amber-700 leading-relaxed">
            Seu jantar tem menos carboidratos para baixar a insulina durante a noite. Isso obriga seu corpo a usar a gordura abdominal como energia enquanto você dorme.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
