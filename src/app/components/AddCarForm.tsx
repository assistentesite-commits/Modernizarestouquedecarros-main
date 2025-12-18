import { useState } from 'react';
import { Car } from '../types';
import { PlusCircle, ChevronDown, ChevronUp } from 'lucide-react';

interface AddCarFormProps {
  onAdd: (car: Omit<Car, 'id'>) => void;
}

export function AddCarForm({ onAdd }: AddCarFormProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [formData, setFormData] = useState<Omit<Car, 'id'>>({
    'ResumoPátio': '',
    'Pátio': '',
    'Modelo': '',
    'Placa': '',
    'dMod': '',
    'Cor': '',
    'Loja': '',
    'Publicado': 'N'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData);
    setFormData({
      'ResumoPátio': '',
      'Pátio': '',
      'Modelo': '',
      'Placa': '',
      'dMod': '',
      'Cor': '',
      'Loja': '',
      'Publicado': 'N'
    });
    setIsExpanded(false);
  };

  const handleChange = (field: keyof Omit<Car, 'id'>, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-4 sm:px-6 py-4 flex items-center justify-between hover:bg-slate-800/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-amber-700/20 to-yellow-700/20 rounded-xl flex items-center justify-center border border-amber-700/30">
            <PlusCircle className="w-5 h-5 text-amber-400" />
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-slate-200">Adicionar Novo Veículo</h3>
        </div>
        <div className="text-slate-400">
          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>

      {isExpanded && (
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 border-t border-slate-800">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                ResumoPátio
              </label>
              <input
                type="text"
                value={formData['ResumoPátio']}
                onChange={(e) => handleChange('ResumoPátio', e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-500 focus:border-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-900/30 transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Pátio
              </label>
              <input
                type="text"
                value={formData['Pátio']}
                onChange={(e) => handleChange('Pátio', e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-500 focus:border-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-900/30 transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Modelo
              </label>
              <input
                type="text"
                value={formData['Modelo']}
                onChange={(e) => handleChange('Modelo', e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-500 focus:border-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-900/30 transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Placa
              </label>
              <input
                type="text"
                value={formData['Placa']}
                onChange={(e) => handleChange('Placa', e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-500 focus:border-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-900/30 transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Ano/Modelo
              </label>
              <input
                type="text"
                value={formData['dMod']}
                onChange={(e) => handleChange('dMod', e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-500 focus:border-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-900/30 transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Cor
              </label>
              <input
                type="text"
                value={formData['Cor']}
                onChange={(e) => handleChange('Cor', e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-500 focus:border-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-900/30 transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Loja
              </label>
              <select
                value={formData['Loja']}
                onChange={(e) => handleChange('Loja', e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 focus:border-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-900/30 transition-all"
              >
                <option value="">Não</option>
                <option value="Sim">Sim</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Publicado
              </label>
              <select
                value={formData['Publicado']}
                onChange={(e) => handleChange('Publicado', e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 focus:border-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-900/30 transition-all"
              >
                <option value="N">N</option>
                <option value="S">S</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-medium rounded-xl shadow-lg shadow-emerald-500/20 hover:shadow-xl hover:shadow-emerald-500/30 transition-all"
          >
            Adicionar Veículo
          </button>
        </form>
      )}
    </div>
  );
}