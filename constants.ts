import { Herb } from './types';

export const HERBS: Herb[] = [
  {
    id: 'turmeric',
    name: 'Curcuma',
    scientificName: 'Curcuma longa',
    thaiName: 'Khamin Chan',
    description: 'Sélectionné comme "herbe phare" pour 2025-2027, le curcuma thaïlandais est mondialement reconnu pour sa pureté.',
    benefits: [
      'Anti-diabète puissant',
      'Soins de la peau éclatante',
      'Anti-inflammatoire pour l\'indigestion',
      'Soulagement de l\'arthrose'
    ],
    markets: ['Médicaments', 'Cosmétiques de luxe', 'Suppléments Premium'],
    color: '#EDA421',
    secondaryColor: '#D4AF37',
    modelType: 'turmeric',
    yearFocus: '2025-2027',
  },
  {
    id: 'phlai',
    name: 'Phlai',
    scientificName: 'Zingiber cassumunar',
    thaiName: 'Phlai',
    description: 'Le cœur battant du bien-être thaïlandais. Une racine essentielle pour la médecine traditionnelle et les spas modernes.',
    benefits: [
      'Relaxation musculaire profonde',
      'Anti-inflammatoire naturel',
      'Apaisement des douleurs',
      'Récupération post-sportive'
    ],
    markets: ['Spas de luxe', 'Médecine Traditionnelle', 'Massage Thaï', 'Médecine Sportive'],
    color: '#C2D67C',
    secondaryColor: '#8FA848',
    modelType: 'phlai',
    stats: '10 077 Spas'
  },
  {
    id: 'galangal',
    name: 'Galanga Noir',
    scientificName: 'Kaempferia parviflora',
    thaiName: 'Krachai Dum',
    description: 'Le secret de la performance. Souvent appelé "Ginseng Thaï", il cible l\'énergie vitale et la force physique.',
    benefits: [
      'Réduction de la graisse viscérale',
      'Booster de performance physique',
      'Amélioration de l\'endurance',
      'Santé métabolique'
    ],
    markets: ['Santé & Fitness', 'Nutrition sportive', 'Suppléments énergétiques'],
    color: '#36213E',
    secondaryColor: '#9A5CA8',
    modelType: 'galangal'
  }
];
