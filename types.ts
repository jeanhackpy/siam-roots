export interface Herb {
  id: string;
  name: string;
  scientificName: string;
  thaiName: string;
  description: string;
  benefits: string[];
  markets: string[];
  color: string;
  secondaryColor: string;
  modelType: 'turmeric' | 'phlai' | 'galangal';
  yearFocus?: string;
  stats?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isLoading?: boolean;
}
