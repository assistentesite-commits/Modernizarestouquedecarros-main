import { useState } from 'react';
import { Car, FilterState, ExtraFilter } from '../types';
import { Search, Plus, X, ChevronDown, ChevronUp, Filter, SlidersHorizontal } from 'lucide-react';

interface FiltersSectionProps {
  cars: Car[];
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

export function FiltersSection({ cars, filters, onFiltersChange }: FiltersSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showMainFilters, setShowMainFilters] = useState(false);

  const getUniqueValues = (field: keyof Car) => {
    return Array.from(new Set(cars.map(car => car[field]).filter(Boolean))).sort();
  };

  const handleFilterChange = (field: keyof FilterState, value: string) => {
    onFiltersChange({ ...filters, [field]: value });
  };

  const addExtraFilter = () => {
    const newFilter: ExtraFilter = {
      id: Date.now().toString(),
      campo: 'ResumoPátio',
      valor: ''
    };
    onFiltersChange({
      ...filters,
      extraFilters: [...filters.extraFilters, newFilter]
    });
  };

  const updateExtraFilter = (id: string, field: 'campo' | 'valor', value: string) => {
    onFiltersChange({
      ...filters,
      extraFilters: filters.extraFilters.map(f =>
        f.id === id ? { ...f, [field]: value } : f
      )
    });
  };

  const removeExtraFilter = (id: string) => {
    onFiltersChange({
      ...filters,
      extraFilters: filters.extraFilters.filter(f => f.id !== id)
    });
  };

  const clearAllFilters = () => {
    onFiltersChange({
      resumoPatio: '',
      patio: '',
      cor: '',
      loja: '',
      publicado: '',
      search: '',
      extraFilters: []
    });
  };

  const filterFields = ['ResumoPátio', 'Pátio', 'Cor', 'Loja', 'Publicado', 'Modelo', 'Placa'];

  const activeFiltersCount = [
    filters.resumoPatio,
    filters.patio,
    filters.cor,
    filters.loja,
    filters.publicado,
    filters.search,
    ...filters.extraFilters.map(f => f.valor)
  ].filter(Boolean).length;

  return (
    <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl overflow-hidden mb-8">
      {/* Compact Header - Always Visible */}
      <div className="p-4 sm:p-6">
        {/* Search Bar - Always Visible */}
        <div className="relative mb-3">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500 w-5 h-5" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            placeholder="Pesquisar em todos os campos..."
            className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-500 focus:border-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-900/30 transition-all"
          />
        </div>

        {/* Expand Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => setShowMainFilters(!showMainFilters)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800/50 border border-slate-700 text-slate-300 font-medium rounded-xl hover:bg-slate-700 hover:border-rose-800/50 transition-all"
          >
            <Filter className="w-4 h-4" />
            <span>Filtros Principais</span>
            {activeFiltersCount > 0 && (
              <span className="px-2 py-0.5 bg-rose-900/30 text-rose-300 text-xs rounded-full border border-rose-800/50">
                {activeFiltersCount}
              </span>
            )}
            {showMainFilters ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800/50 border border-slate-700 text-slate-300 font-medium rounded-xl hover:bg-slate-700 hover:border-rose-800/50 transition-all"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">Extras</span>
            {filters.extraFilters.length > 0 && (
              <span className="px-2 py-0.5 bg-rose-900/30 text-rose-300 text-xs rounded-full border border-rose-800/50">
                {filters.extraFilters.length}
              </span>
            )}
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Filters - Collapsible */}
      {showMainFilters && (
        <div className="px-4 sm:px-6 pb-6 border-t border-slate-800 pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                ResumoPátio
              </label>
              <select
                value={filters.resumoPatio}
                onChange={(e) => handleFilterChange('resumoPatio', e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 focus:border-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-900/30 transition-all"
              >
                <option value="">Todos</option>
                {getUniqueValues('ResumoPátio').map(val => (
                  <option key={val} value={val}>{val}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Pátio
              </label>
              <select
                value={filters.patio}
                onChange={(e) => handleFilterChange('patio', e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 focus:border-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-900/30 transition-all"
              >
                <option value="">Todos</option>
                {getUniqueValues('Pátio').map(val => (
                  <option key={val} value={val}>{val}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Cor
              </label>
              <select
                value={filters.cor}
                onChange={(e) => handleFilterChange('cor', e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 focus:border-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-900/30 transition-all"
              >
                <option value="">Todos</option>
                {getUniqueValues('Cor').map(val => (
                  <option key={val} value={val}>{val}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Loja
              </label>
              <select
                value={filters.loja}
                onChange={(e) => handleFilterChange('loja', e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 focus:border-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-900/30 transition-all"
              >
                <option value="">Todos</option>
                <option value="Sim">Apenas Sim</option>
                <option value="Vazio">Apenas Vazio</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Publicado
              </label>
              <select
                value={filters.publicado}
                onChange={(e) => handleFilterChange('publicado', e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 focus:border-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-900/30 transition-all"
              >
                <option value="">Todos</option>
                <option value="S">Apenas S</option>
                <option value="N">Apenas N</option>
              </select>
            </div>
          </div>

          {activeFiltersCount > 0 && (
            <div className="mt-4">
              <button
                onClick={clearAllFilters}
                className="px-4 py-2.5 bg-slate-800 border border-slate-700 text-slate-300 font-medium rounded-xl hover:bg-slate-700 hover:border-slate-600 transition-all"
              >
                Limpar Todos os Filtros
              </button>
            </div>
          )}
        </div>
      )}

      {/* Extra Filters - Collapsible */}
      {isExpanded && (
        <div className="px-4 sm:px-6 pb-6 border-t border-slate-800 pt-6">
          {/* Extra Filters List */}
          {filters.extraFilters.length > 0 && (
            <div className="mb-6 space-y-3">
              <p className="text-sm font-medium text-slate-400 mb-3">Filtros Extras</p>
              {filters.extraFilters.map(filter => (
                <div key={filter.id} className="flex flex-col sm:flex-row gap-3">
                  <select
                    value={filter.campo}
                    onChange={(e) => updateExtraFilter(filter.id, 'campo', e.target.value)}
                    className="w-full sm:w-1/3 px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 focus:border-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-900/30 transition-all"
                  >
                    {filterFields.map(field => (
                      <option key={field} value={field}>{field}</option>
                    ))}
                  </select>
                  <select
                    value={filter.valor}
                    onChange={(e) => updateExtraFilter(filter.id, 'valor', e.target.value)}
                    className="flex-1 px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 focus:border-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-900/30 transition-all"
                  >
                    <option value="">Selecione...</option>
                    {getUniqueValues(filter.campo as keyof Car).map(val => (
                      <option key={val} value={val}>{val || 'Vazio'}</option>
                    ))}
                  </select>
                  <button
                    onClick={() => removeExtraFilter(filter.id)}
                    className="p-2.5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl hover:bg-red-500/20 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Action Button */}
          <button
            onClick={addExtraFilter}
            className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 border border-slate-700 text-slate-300 font-medium rounded-xl hover:bg-slate-700 hover:border-slate-600 transition-all"
          >
            <Plus className="w-4 h-4" />
            Adicionar Filtro Extra
          </button>
        </div>
      )}
    </div>
  );
}