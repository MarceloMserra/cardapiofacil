import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { LogOut, Trash2, AlertTriangle } from 'lucide-react';

const Settings: React.FC = () => {
  const { resetApp } = useApp();
  const navigate = useNavigate();

  const handleReset = () => {
    if (window.confirm('Tem certeza que deseja apagar todos os seus dados? Esta ação não pode ser desfeita.')) {
      resetApp();
      navigate('/onboarding');
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Configurações</h2>
        <p className="text-gray-500 text-sm mb-6">Gerencie seus dados e preferências.</p>

        <div className="space-y-4">
          <button 
            onClick={() => navigate('/onboarding')}
            className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                <LogOut size={20} />
              </div>
              <div className="text-left">
                <span className="font-bold text-gray-800 block">Refazer Perfil</span>
                <span className="text-xs text-gray-500">Atualizar peso, medidas e preferências</span>
              </div>
            </div>
          </button>

          <button 
            onClick={handleReset}
            className="w-full flex items-center justify-between p-4 bg-red-50 rounded-2xl hover:bg-red-100 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
                <Trash2 size={20} />
              </div>
              <div className="text-left">
                <span className="font-bold text-red-700 block">Apagar Tudo</span>
                <span className="text-xs text-red-500">Excluir histórico e cardápio</span>
              </div>
            </div>
          </button>
        </div>
      </div>

      <div className="bg-amber-50 rounded-3xl p-5 border border-amber-100 flex gap-3">
        <AlertTriangle size={24} className="text-amber-500 shrink-0" />
        <div>
          <h3 className="font-bold text-amber-900 mb-1">Aviso Médico</h3>
          <p className="text-sm text-amber-800 leading-relaxed">
            Este aplicativo fornece sugestões alimentares baseadas em ingredientes de baixo custo e estratégias gerais para resistência à insulina. 
            <strong>Não substitui o acompanhamento médico ou nutricional.</strong> Se você sentir dores fortes, tontura, vômitos ou hipoglicemia, procure atendimento médico imediatamente.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Settings;
