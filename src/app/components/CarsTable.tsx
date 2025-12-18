import { Car, FilterState } from '../types';
import { Trash2, Database, Car as CarIcon } from 'lucide-react';
import { useMemo } from 'react';

interface CarsTableProps {
  cars: Car[];
  filters: FilterState;
  onToggleLoja: (index: number) => void;
  onTogglePublicado: (index: number) => void;
  onDelete: (index: number) => void;
}

export function CarsTable({ cars, filters, onToggleLoja, onTogglePublicado, onDelete }: CarsTableProps) {
  const filteredCars = useMemo(() => {
    return cars.filter((car, index) => {
      if (filters.resumoPatio && car['ResumoPátio'] !== filters.resumoPatio) return false;
      if (filters.patio && car['Pátio'] !== filters.patio) return false;
      if (filters.cor && car['Cor'] !== filters.cor) return false;
      if (filters.loja === 'Sim' && car['Loja'] !== 'Sim') return false;
      if (filters.loja === 'Vazio' && car['Loja'] !== '') return false;
      if (filters.publicado && car['Publicado'] !== filters.publicado) return false;

      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const searchableFields = [
          car['ResumoPátio'],
          car['Pátio'],
          car['Modelo'],
          car['Placa'],
          car['dMod'],
          car['Cor'],
          car['Loja'],
          car['Publicado']
        ];
        const matches = searchableFields.some(field =>
          field.toLowerCase().includes(searchLower)
        );
        if (!matches) return false;
      }

      if (filters.extraFilters.length > 0) {
        const passesExtraFilters = filters.extraFilters.some(filter => {
          const carValue = car[filter.campo as keyof Car] || '';
          return carValue === filter.valor;
        });
        if (!passesExtraFilters) return false;
      }

      return true;
    }).map((car, filteredIndex) => ({
      ...car,
      originalIndex: cars.indexOf(car)
    }));
  }, [cars, filters]);

  return (
    <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl overflow-hidden mb-8">
      <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-rose-900/20 to-red-800/20 rounded-xl flex items-center justify-center border border-rose-900/30">
            <Database className="w-5 h-5 text-rose-400" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-200">Inventário</h2>
            <p className="text-sm text-slate-500">
              {filteredCars.length} {filteredCars.length === 1 ? 'veículo' : 'veículos'}
            </p>
          </div>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800">
              <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">ResumoPátio</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Pátio</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Modelo</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Placa</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Ano/Modelo</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Cor</th>
              <th className="px-6 py-4 text-center text-xs font-medium text-slate-400 uppercase tracking-wider">Loja</th>
              <th className="px-6 py-4 text-center text-xs font-medium text-slate-400 uppercase tracking-wider">Publicado</th>
              <th className="px-6 py-4 text-center text-xs font-medium text-slate-400 uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredCars.map((car) => (
              <tr
                key={car.id}
                className="hover:bg-slate-800/30 transition-colors"
              >
                <td className="px-6 py-4 text-sm text-slate-300">{car['ResumoPátio']}</td>
                <td className="px-6 py-4 text-sm text-slate-300">{car['Pátio']}</td>
                <td className="px-6 py-4 text-sm text-slate-200 font-medium">{car['Modelo']}</td>
                <td className="px-6 py-4 text-sm text-slate-300 font-mono">{car['Placa']}</td>
                <td className="px-6 py-4 text-sm text-slate-300">{car['dMod']}</td>
                <td className="px-6 py-4 text-sm text-slate-300">{car['Cor']}</td>
                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => onToggleLoja(car.originalIndex)}
                    className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      car['Loja'] === 'Sim'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30'
                        : 'bg-slate-800 text-slate-500 border border-slate-700 hover:bg-slate-700'
                    }`}
                  >
                    {car['Loja'] === 'Sim' ? 'Sim' : '-'}
                  </button>
                </td>
                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => onTogglePublicado(car.originalIndex)}
                    className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      car['Publicado'] === 'S'
                        ? 'bg-rose-900/30 text-rose-300 border border-rose-800/50 hover:bg-rose-900/40'
                        : 'bg-slate-800 text-slate-500 border border-slate-700 hover:bg-slate-700'
                    }`}
                  >
                    {car['Publicado']}
                  </button>
                </td>
                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => {
                      if (confirm('Tem certeza que deseja excluir este veículo?')) {
                        onDelete(car.originalIndex);
                      }
                    }}
                    className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors border border-transparent hover:border-red-500/20"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredCars.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 bg-slate-800/50 rounded-xl flex items-center justify-center border border-slate-700/50">
              <Database className="w-8 h-8 text-slate-600" />
            </div>
            <p className="text-slate-500">Nenhum veículo encontrado com os filtros aplicados</p>
          </div>
        )}
      </div>

      {/* Mobile Card View */}
      <div className="lg:hidden p-4 space-y-4">
        {filteredCars.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 bg-slate-800/50 rounded-xl flex items-center justify-center border border-slate-700/50">
              <Database className="w-8 h-8 text-slate-600" />
            </div>
            <p className="text-slate-500">Nenhum veículo encontrado</p>
          </div>
        ) : (
          filteredCars.map((car) => (
            <div
              key={car.id}
              className="bg-slate-800/40 border border-slate-700 rounded-xl p-4 space-y-3"
            >
              {/* Header com Modelo e Ações */}
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-700">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <CarIcon className="w-4 h-4 text-rose-400" />
                    <h3 className="font-semibold text-slate-200">{car['Modelo']}</h3>
                  </div>
                  <p className="text-sm text-slate-400 font-mono">{car['Placa']}</p>
                </div>
                <button
                  onClick={() => {
                    if (confirm('Tem certeza que deseja excluir este veículo?')) {
                      onDelete(car.originalIndex);
                    }
                  }}
                  className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors border border-transparent hover:border-red-500/20"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Informações */}
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-slate-500 text-xs mb-1">ResumoPátio</p>
                  <p className="text-slate-300">{car['ResumoPátio']}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-xs mb-1">Pátio</p>
                  <p className="text-slate-300">{car['Pátio']}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-xs mb-1">Ano/Modelo</p>
                  <p className="text-slate-300">{car['dMod']}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-xs mb-1">Cor</p>
                  <p className="text-slate-300">{car['Cor']}</p>
                </div>
              </div>

              {/* Toggles */}
              <div className="flex gap-3 pt-3 border-t border-slate-700">
                <div className="flex-1">
                  <p className="text-slate-500 text-xs mb-2">Loja</p>
                  <button
                    onClick={() => onToggleLoja(car.originalIndex)}
                    className={`w-full px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      car['Loja'] === 'Sim'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-slate-800 text-slate-500 border border-slate-700'
                    }`}
                  >
                    {car['Loja'] === 'Sim' ? 'Sim' : '-'}
                  </button>
                </div>
                <div className="flex-1">
                  <p className="text-slate-500 text-xs mb-2">Publicado</p>
                  <button
                    onClick={() => onTogglePublicado(car.originalIndex)}
                    className={`w-full px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      car['Publicado'] === 'S'
                        ? 'bg-rose-900/30 text-rose-300 border border-rose-800/50'
                        : 'bg-slate-800 text-slate-500 border border-slate-700'
                    }`}
                  >
                    {car['Publicado']}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}