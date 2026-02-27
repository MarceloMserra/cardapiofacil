import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { v4 as uuidv4 } from 'uuid';
import { Activity, TrendingDown, Plus, Scale, Ruler } from 'lucide-react';

const Progress: React.FC = () => {
  const { profile, progress, addProgress } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [newEntry, setNewEntry] = useState({
    weight: profile?.weight || 0,
    waist: profile?.waist || 0,
    energy: 3,
    libido: 3
  });

  if (!profile) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addProgress({
      id: uuidv4(),
      date: new Date().toISOString(),
      ...newEntry
    });
    setShowForm(false);
  };

  const chartData = [
    { date: 'Início', weight: profile.weight, waist: profile.waist },
    ...progress.map(p => ({
      date: format(parseISO(p.date), 'dd/MM', { locale: ptBR }),
      weight: p.weight,
      waist: p.waist
    }))
  ];

  const currentWeight = progress.length > 0 ? progress[progress.length - 1].weight : profile.weight;
  const currentWaist = progress.length > 0 ? progress[progress.length - 1].waist : profile.waist;
  
  const weightDiff = currentWeight - profile.weight;
  const waistDiff = currentWaist - profile.waist;

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Sua Evolução</h2>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-emerald-600 text-white p-2 rounded-xl shadow-sm hover:bg-emerald-700 transition-colors"
        >
          <Plus size={24} />
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 shadow-sm border border-emerald-100 mb-6 animate-in slide-in-from-top-4">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Activity className="text-emerald-500" size={20} />
            Novo Registro
          </h3>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Peso (kg)</label>
              <input 
                type="number" 
                step="0.1"
                value={newEntry.weight} 
                onChange={e => setNewEntry({...newEntry, weight: Number(e.target.value)})}
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cintura (cm)</label>
              <input 
                type="number" 
                step="0.5"
                value={newEntry.waist} 
                onChange={e => setNewEntry({...newEntry, waist: Number(e.target.value)})}
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Nível de Energia (1-5)</label>
            <div className="flex justify-between gap-2">
              {[1, 2, 3, 4, 5].map(n => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setNewEntry({...newEntry, energy: n})}
                  className={`flex-1 py-2 rounded-xl border font-bold transition-colors ${newEntry.energy === n ? 'bg-amber-100 border-amber-500 text-amber-700' : 'bg-gray-50 border-gray-200 text-gray-500'}`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Libido / Disposição (1-5)</label>
            <div className="flex justify-between gap-2">
              {[1, 2, 3, 4, 5].map(n => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setNewEntry({...newEntry, libido: n})}
                  className={`flex-1 py-2 rounded-xl border font-bold transition-colors ${newEntry.libido === n ? 'bg-blue-100 border-blue-500 text-blue-700' : 'bg-gray-50 border-gray-200 text-gray-500'}`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-3 rounded-xl border border-gray-300 font-bold text-gray-600">Cancelar</button>
            <button type="submit" className="flex-1 py-3 rounded-xl bg-emerald-600 text-white font-bold shadow-md">Salvar</button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
          <Scale size={24} className="text-emerald-500 mb-2" />
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Peso Atual</span>
          <span className="text-2xl font-bold text-gray-800">{currentWeight} kg</span>
          {weightDiff !== 0 && (
            <span className={`text-sm font-medium mt-1 flex items-center gap-1 ${weightDiff < 0 ? 'text-emerald-500' : 'text-red-500'}`}>
              {weightDiff < 0 ? <TrendingDown size={14} /> : null}
              {weightDiff > 0 ? '+' : ''}{weightDiff.toFixed(1)} kg
            </span>
          )}
        </div>
        
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
          <Ruler size={24} className="text-blue-500 mb-2" />
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Cintura Atual</span>
          <span className="text-2xl font-bold text-gray-800">{currentWaist} cm</span>
          {waistDiff !== 0 && (
            <span className={`text-sm font-medium mt-1 flex items-center gap-1 ${waistDiff < 0 ? 'text-blue-500' : 'text-red-500'}`}>
              {waistDiff < 0 ? <TrendingDown size={14} /> : null}
              {waistDiff > 0 ? '+' : ''}{waistDiff.toFixed(1)} cm
            </span>
          )}
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-6">
        <h3 className="font-bold text-gray-800 mb-6">Gráfico de Peso</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} dy={10} />
              <YAxis domain={['dataMin - 2', 'dataMax + 2']} axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} dx={-10} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ fontWeight: 'bold' }}
              />
              <Line type="monotone" dataKey="weight" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} name="Peso (kg)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-800 mb-6">Gráfico de Cintura</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} dy={10} />
              <YAxis domain={['dataMin - 2', 'dataMax + 2']} axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} dx={-10} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ fontWeight: 'bold' }}
              />
              <Line type="monotone" dataKey="waist" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} name="Cintura (cm)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      <div className="text-center pb-8">
        <p className="text-xs text-gray-400">
          Aviso: Este app não substitui orientação médica. Consulte seu médico para ajustes no tratamento.
        </p>
      </div>
    </div>
  );
};

export default Progress;
