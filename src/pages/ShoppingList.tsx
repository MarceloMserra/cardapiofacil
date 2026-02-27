import React from 'react';
import { useApp } from '../store/AppContext';
import { CheckCircle2, Circle, ShoppingBag, Printer } from 'lucide-react';

const ShoppingList: React.FC = () => {
  const { shoppingList, toggleShoppingItem } = useApp();

  if (!shoppingList || shoppingList.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center">
        <ShoppingBag size={48} className="text-gray-300 mb-4" />
        <h2 className="text-xl font-bold text-gray-800 mb-2">Lista Vazia</h2>
        <p className="text-gray-500">Gere um cardápio primeiro.</p>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const categories = {
    proteins: 'Proteínas',
    carbs: 'Carboidratos (Arroz, Feijão, etc)',
    vegetables: 'Legumes e Verduras',
    fruits: 'Frutas',
    seasonings: 'Temperos',
    others: 'Outros'
  };

  const groupedList = shoppingList.reduce((acc, item, index) => {
    const cat = item.ingredient.category;
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push({ ...item, index });
    return acc;
  }, {} as Record<string, any[]>);

  const checkedCount = shoppingList.filter(i => i.checked).length;
  const totalCount = shoppingList.length;
  const progress = Math.round((checkedCount / totalCount) * 100);

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-6 relative">
        <button 
          onClick={handlePrint}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <Printer size={20} />
        </button>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Lista de Compras</h2>
        <p className="text-gray-500 text-sm mb-6">Baseada no seu cardápio semanal.</p>

        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-bold text-emerald-600">{progress}% Concluído</span>
          <span className="text-sm text-gray-400 font-medium">{checkedCount} de {totalCount} itens</span>
        </div>
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-emerald-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="space-y-6">
        {(Object.entries(groupedList) as [string, any[]][]).map(([category, items]) => (
          <div key={category} className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-2 h-6 bg-emerald-500 rounded-full block"></span>
              {categories[category as keyof typeof categories] || 'Outros'}
            </h3>
            
            <ul className="space-y-1">
              {items.map(item => (
                <li 
                  key={item.index}
                  onClick={() => toggleShoppingItem(item.index)}
                  className={`flex items-center justify-between p-3 rounded-2xl cursor-pointer transition-colors ${
                    item.checked ? 'bg-gray-50 opacity-60' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.checked ? (
                      <CheckCircle2 className="text-emerald-500 shrink-0" size={24} />
                    ) : (
                      <Circle className="text-gray-300 shrink-0" size={24} />
                    )}
                    <span className={`font-medium ${item.checked ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                      {item.ingredient.name}
                    </span>
                  </div>
                  <span className="text-sm font-bold text-gray-500 bg-white px-2 py-1 rounded-lg border border-gray-100">
                    {item.ingredient.amount} {item.ingredient.unit}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShoppingList;
