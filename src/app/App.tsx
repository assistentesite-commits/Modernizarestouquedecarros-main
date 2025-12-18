import { useState, useEffect } from 'react';
import { FileUpload } from './components/FileUpload';
import { FiltersSection } from './components/FiltersSection';
import { CarsTable } from './components/CarsTable';
import { AddCarForm } from './components/AddCarForm';
import { Car, FilterState } from './types';
import * as XLSX from 'xlsx';
import { toast, Toaster } from 'sonner';
import { Download, RotateCcw, Upload } from 'lucide-react';

export default function App() {
  const [cars, setCars] = useState<Car[]>([]);
  const [filters, setFilters] = useState<FilterState>({
    resumoPatio: '',
    patio: '',
    cor: '',
    loja: '',
    publicado: '',
    search: '',
    extraFilters: []
  });

  // Carregar dados do localStorage ao iniciar
  useEffect(() => {
    const stored = localStorage.getItem('estoqueCarros');
    if (stored) {
      try {
        const data = JSON.parse(stored);
        setCars(data);
        toast.success('Dados carregados com sucesso!');
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      }
    }
  }, []);

  // Salvar no localStorage sempre que houver mudança
  useEffect(() => {
    if (cars.length > 0) {
      localStorage.setItem('estoqueCarros', JSON.stringify(cars));
    }
  }, [cars]);

  const handleFileUpload = (data: Car[]) => {
    setCars(data);
    toast.success(`${data.length} carros carregados com sucesso!`);
  };

  const handleToggleLoja = (index: number) => {
    setCars(prev => prev.map((car, i) => 
      i === index ? { ...car, Loja: car.Loja === 'Sim' ? '' : 'Sim' } : car
    ));
  };

  const handleTogglePublicado = (index: number) => {
    setCars(prev => prev.map((car, i) => 
      i === index ? { ...car, Publicado: car.Publicado === 'S' ? 'N' : 'S' } : car
    ));
  };

  const handleDeleteCar = (index: number) => {
    setCars(prev => prev.filter((_, i) => i !== index));
    toast.success('Carro removido com sucesso!');
  };

  const handleAddCar = (newCar: Omit<Car, 'id'>) => {
    setCars(prev => [...prev, { ...newCar, id: Date.now().toString() }]);
    toast.success('Carro adicionado com sucesso!');
  };

  const handleExport = () => {
    const worksheet = XLSX.utils.json_to_sheet(cars.map(({ id, ...car }) => car));
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Carros');
    XLSX.writeFile(workbook, 'estoque_atualizado.xlsx');
    toast.success('Arquivo exportado com sucesso!');
  };

  const handleReset = () => {
    if (confirm('Deseja realmente apagar todas as alterações e iniciar nova pesquisa?')) {
      localStorage.removeItem('estoqueCarros');
      setCars([]);
      setFilters({
        resumoPatio: '',
        patio: '',
        cor: '',
        loja: '',
        publicado: '',
        search: '',
        extraFilters: []
      });
      toast.info('Dados resetados!');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <Toaster position="top-right" richColors />
      
      {/* Header */}
      <div className="bg-gradient-to-r from-[#8B1538] via-[#A52A2A] to-[#8B1538] border-b border-rose-900/50 backdrop-blur-xl shadow-lg shadow-rose-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-rose-900 to-red-800 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-rose-900/30">
              <span className="text-xl sm:text-2xl">🚗</span>
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
                Gestão de Estoque
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-rose-200/80">Sistema Avançado de Inventário Automotivo</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Action Buttons */}
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
          <FileUpload onUpload={handleFileUpload} />
          
          <button
            onClick={handleExport}
            disabled={cars.length === 0}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-800 border border-slate-700 text-slate-200 font-medium rounded-xl hover:bg-slate-700 hover:border-slate-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-5 h-5" />
            Exportar Excel
          </button>

          <button
            onClick={handleReset}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-800 border border-slate-700 text-slate-200 font-medium rounded-xl hover:bg-slate-700 hover:border-slate-600 transition-all"
          >
            <RotateCcw className="w-5 h-5" />
            Resetar
          </button>
        </div>

        {cars.length > 0 && (
          <>
            {/* Filters */}
            <FiltersSection 
              cars={cars}
              filters={filters}
              onFiltersChange={setFilters}
            />

            {/* Table */}
            <CarsTable
              cars={cars}
              filters={filters}
              onToggleLoja={handleToggleLoja}
              onTogglePublicado={handleTogglePublicado}
              onDelete={handleDeleteCar}
            />

            {/* Add Car Form */}
            <AddCarForm onAdd={handleAddCar} />
          </>
        )}

        {cars.length === 0 && (
          <div className="text-center py-24">
            <div className="w-24 h-24 mx-auto mb-6 bg-slate-800/50 rounded-2xl flex items-center justify-center border border-slate-700/50">
              <Upload className="w-12 h-12 text-slate-600" />
            </div>
            <h3 className="text-2xl font-semibold text-slate-200 mb-2">
              Nenhum Arquivo Carregado
            </h3>
            <p className="text-slate-500">
              Faça upload de um arquivo Excel para iniciar a gestão do inventário
            </p>
          </div>
        )}
      </div>
    </div>
  );
}