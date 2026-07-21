export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  images: string[];
  status: string;
}

export const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Villa Somptueuse sur la lagune',
    description: 'Magnifique villa avec vue imprenable sur la lagune, piscine à débordement et jardins paysagers. Elle offre des prestations de très haut standing, de larges baies vitrées pour une luminosité optimale, et un ponton privé pour votre bateau.',
    price: 85000000,
    location: 'Abidjan',
    bedrooms: 5,
    bathrooms: 6,
    area: 1200,
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000&auto=format&fit=crop'
    ],
    status: 'available'
  },
  {
    id: '2',
    title: 'Appartement de prestige vue mer',
    description: 'Appartement ultra moderne situé au dernier étage offrant une vue panoramique sur l\'océan. La décoration contemporaine, la terrasse filante de 100m² et le jacuzzi intégré en font un véritable bijou immobilier.',
    price: 32000000,
    location: 'Cotonou',
    bedrooms: 3,
    bathrooms: 3,
    area: 250,
    images: [
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2000&auto=format&fit=crop'
    ],
    status: 'available'
  },
  {
    id: '3',
    title: 'Domaine d\'exception',
    description: 'Vaste domaine avec maison de maître, dépendances et parc arboré de plusieurs hectares. Parfait pour une résidence principale éloignée du tumulte ou une conversion en boutique-hôtel exclusif.',
    price: 120000000,
    location: 'Aboisso',
    bedrooms: 8,
    bathrooms: 7,
    area: 5000,
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2000&auto=format&fit=crop'
    ],
    status: 'available'
  },
  {
    id: '4',
    title: 'Maison Contemporaine',
    description: 'Maison d\'architecte aux lignes épurées, grandes baies vitrées et matériaux nobles. Chaque espace a été pensé pour allier confort, domotique de pointe et intégration parfaite avec la nature environnante.',
    price: 45000000,
    location: 'Bonoua',
    bedrooms: 4,
    bathrooms: 4,
    area: 450,
    images: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=2000&auto=format&fit=crop'
    ],
    status: 'available'
  },
  {
    id: '5',
    title: 'Terrain Constructible Premium',
    description: 'Rare parcelle constructible dans un quartier résidentiel très prisé, viabilisée et prête à accueillir votre futur projet de villa de rêve. Vue dégagée et orientation parfaite.',
    price: 15000000,
    location: 'Abidjan',
    bedrooms: 0,
    bathrooms: 0,
    area: 2000,
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000&auto=format&fit=crop'
    ],
    status: 'available'
  },
  {
    id: '6',
    title: 'Penthouse d\'exception',
    description: 'Penthouse exclusif avec terrasse privée, jacuzzi et vue plongeante sur toute la ville. Un chef-d\'œuvre de design intérieur, sécurisé 24/7, offrant une intimité totale en plein centre urbain.',
    price: 55000000,
    location: 'Cotonou',
    bedrooms: 4,
    bathrooms: 5,
    area: 400,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop'
    ],
    status: 'available'
  }
];
