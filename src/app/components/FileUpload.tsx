import { useRef } from 'react';
import { Upload } from 'lucide-react';
import * as XLSX from 'xlsx';
import { Car } from '../types';

interface FileUploadProps {
  onUpload: (data: Car[]) => void;
}

export function FileUpload({ onUpload }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = new Uint8Array(event.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const json = XLSX.utils.sheet_to_json(sheet);

        const cars: Car[] = json.map((row: any, index) => ({
          id: Date.now().toString() + index,
          'ResumoPátio': row['ResumoPátio'] || row['ResumoPatio'] || '',
          'Pátio': row['Pátio'] || row['Patio'] || '',
          'Modelo': row['Modelo'] || '',
          'Placa': row['Placa'] || '',
          'dMod': row['dMod'] || '',
          'Cor': row['Cor'] || '',
          'Loja': row['Loja'] || '',
          'Publicado': (row['Publicado'] || row['publicado'] || 'N').toUpperCase() === 'S' ? 'S' : 'N'
        }));

        onUpload(cars);
      } catch (error) {
        console.error('Erro ao ler arquivo:', error);
        alert('Erro ao processar o arquivo. Verifique se é um arquivo Excel válido.');
      }
    };
    reader.readAsArrayBuffer(file);
    
    // Reset input
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <div className="flex-1">
      <input
        ref={inputRef}
        type="file"
        accept=".xlsx,.xls"
        onChange={handleFileChange}
        className="hidden"
        id="file-upload"
      />
      <label
        htmlFor="file-upload"
        className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#8B1538] to-[#A52A2A] text-white font-medium rounded-xl shadow-lg shadow-rose-900/30 hover:shadow-xl hover:shadow-rose-900/40 hover:from-[#9B1540] hover:to-[#B53535] transition-all cursor-pointer"
      >
        <Upload className="w-5 h-5" />
        Carregar Excel
      </label>
    </div>
  );
}