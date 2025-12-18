export interface Car {
  id?: string;
  'ResumoPátio': string;
  'Pátio': string;
  'Modelo': string;
  'Placa': string;
  'dMod': string;
  'Cor': string;
  'Loja': string;
  'Publicado': string;
}

export interface ExtraFilter {
  id: string;
  campo: string;
  valor: string;
}

export interface FilterState {
  resumoPatio: string;
  patio: string;
  cor: string;
  loja: string;
  publicado: string;
  search: string;
  extraFilters: ExtraFilter[];
}
