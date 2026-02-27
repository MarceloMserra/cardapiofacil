import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { UserProfile, ActivityLevel, Budget, TimeAvailable } from '../types';

const Onboarding: React.FC = () => {
  const { saveProfile, generatePlan } = useApp();
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<Partial<UserProfile>>({
    height: 168,
    weight: 95,
    waist: 105,
    activityLevel: 'sedentary',
    preferences: {
      eatsMeat: true,
      eatsChicken: true,
      eatsEggs: true,
      eatsFish: true,
      allergies: [],
      budget: 'low',
      timeAvailable: 20,
      equipment: {
        stove: true,
        airfryer: false,
        microwave: false
      },
      coffeeWithSugar: true,
      coffeeSugarAmount: 1,
      allowBread: false
    }
  });

  const updateProfile = (field: keyof UserProfile, value: any) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const updatePreference = (field: keyof UserProfile['preferences'], value: any) => {
    setProfile(prev => ({
      ...prev,
      preferences: { ...prev.preferences!, [field]: value }
    }));
  };

  const updateEquipment = (field: keyof UserProfile['preferences']['equipment'], value: boolean) => {
    setProfile(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences!,
        equipment: { ...prev.preferences!.equipment, [field]: value }
      }
    }));
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      saveProfile(profile as UserProfile);
      generatePlan();
      navigate('/');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-sm p-6 mt-4">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Bem-vindo ao Cardápio IR Fácil</h2>
        <p className="text-gray-500 mt-2">Vamos configurar seu plano para baixar a insulina e perder gordura abdominal, gastando pouco.</p>
        
        <div className="flex gap-2 mt-6">
          {[1, 2, 3, 4].map(s => (
            <div key={s} className={`h-2 flex-1 rounded-full ${s <= step ? 'bg-emerald-500' : 'bg-gray-200'}`} />
          ))}
        </div>
      </div>

      {step === 1 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
          <h3 className="text-lg font-semibold">Suas Medidas</h3>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Altura (cm)</label>
            <input type="number" value={profile.height} onChange={e => updateProfile('height', Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none" />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Peso (kg)</label>
            <input type="number" value={profile.weight} onChange={e => updateProfile('weight', Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cintura (cm)</label>
            <input type="number" value={profile.waist} onChange={e => updateProfile('waist', Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" />
            <p className="text-xs text-gray-500 mt-1">Medida na altura do umbigo. Acima de 90cm (homens) indica gordura visceral alta.</p>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
          <h3 className="text-lg font-semibold">Preferências Alimentares</h3>
          
          <div className="space-y-3">
            <label className="flex items-center p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50">
              <input type="checkbox" checked={profile.preferences?.eatsMeat} onChange={e => updatePreference('eatsMeat', e.target.checked)} className="w-5 h-5 text-emerald-600 rounded focus:ring-emerald-500" />
              <span className="ml-3 font-medium">Como carne vermelha</span>
            </label>
            <label className="flex items-center p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50">
              <input type="checkbox" checked={profile.preferences?.eatsChicken} onChange={e => updatePreference('eatsChicken', e.target.checked)} className="w-5 h-5 text-emerald-600 rounded focus:ring-emerald-500" />
              <span className="ml-3 font-medium">Como frango</span>
            </label>
            <label className="flex items-center p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50">
              <input type="checkbox" checked={profile.preferences?.eatsFish} onChange={e => updatePreference('eatsFish', e.target.checked)} className="w-5 h-5 text-emerald-600 rounded focus:ring-emerald-500" />
              <span className="ml-3 font-medium">Como peixe (sardinha/atum)</span>
            </label>
            <label className="flex items-center p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50">
              <input type="checkbox" checked={profile.preferences?.eatsEggs} onChange={e => updatePreference('eatsEggs', e.target.checked)} className="w-5 h-5 text-emerald-600 rounded focus:ring-emerald-500" />
              <span className="ml-3 font-medium">Como ovos</span>
            </label>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
          <h3 className="text-lg font-semibold">Rotina e Orçamento</h3>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tempo para cozinhar por refeição</label>
            <div className="grid grid-cols-3 gap-2">
              {[10, 20, 30].map(time => (
                <button
                  key={time}
                  onClick={() => updatePreference('timeAvailable', time as TimeAvailable)}
                  className={`py-2 px-1 rounded-xl border text-sm font-medium transition-colors ${profile.preferences?.timeAvailable === time ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                >
                  {time} min
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Equipamentos disponíveis</label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input type="checkbox" checked={profile.preferences?.equipment.stove} onChange={e => updateEquipment('stove', e.target.checked)} className="w-4 h-4 text-emerald-600 rounded" />
                <span className="ml-2 text-sm">Fogão</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" checked={profile.preferences?.equipment.airfryer} onChange={e => updateEquipment('airfryer', e.target.checked)} className="w-4 h-4 text-emerald-600 rounded" />
                <span className="ml-2 text-sm">Airfryer</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" checked={profile.preferences?.equipment.microwave} onChange={e => updateEquipment('microwave', e.target.checked)} className="w-4 h-4 text-emerald-600 rounded" />
                <span className="ml-2 text-sm">Microondas</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
          <h3 className="text-lg font-semibold">O Cafézinho</h3>
          
          <div className="bg-amber-50 p-4 rounded-xl border border-amber-200">
            <p className="text-sm text-amber-800 mb-4">
              Sabemos que tirar o açúcar do café é difícil. O plano permite <strong>1 café com açúcar por dia</strong> pela manhã. O segredo é não tomar açúcar o dia todo.
            </p>
            
            <label className="flex items-center p-3 bg-white border border-amber-200 rounded-xl cursor-pointer">
              <input type="checkbox" checked={profile.preferences?.coffeeWithSugar} onChange={e => updatePreference('coffeeWithSugar', e.target.checked)} className="w-5 h-5 text-amber-600 rounded focus:ring-amber-500" />
              <span className="ml-3 font-medium text-gray-800">Tomo café com açúcar de manhã</span>
            </label>

            {profile.preferences?.coffeeWithSugar && (
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Quantas colheres de chá?</label>
                <input type="number" min="1" max="5" value={profile.preferences?.coffeeSugarAmount} onChange={e => updatePreference('coffeeSugarAmount', Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none" />
                <p className="text-xs text-gray-500 mt-2">Dica: Tente reduzir meia colher por semana, ou adicionar uma pitada de canela.</p>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="mt-8">
        <button
          onClick={handleNext}
          className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-md hover:bg-emerald-700 transition-colors active:scale-[0.98]"
        >
          {step === 4 ? 'Gerar Meu Cardápio' : 'Continuar'}
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
