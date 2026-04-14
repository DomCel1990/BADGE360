export interface DataResponse {
  idPie: number;
  type: 'EXIT' | 'ENTRY';
  date: string;
  amount: number;
  category: string;
}
