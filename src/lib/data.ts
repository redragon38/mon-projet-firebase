import type { Product, Partner, Category } from './definitions';
import imageData from './placeholder-images.json';

export const categories: Category[] = [
  'Vin & Spiritueux Premium',
  'Produits Biologiques & Sains',
  'Épicerie Fine & Premium',
];

export const products: Product[] = [
  {
    id: 'prod-1',
    name: 'Château Lafite Rothschild 2018',
    description: 'Un Pauillac d\'exception, célèbre pour son élégance, sa complexité et son remarquable potentiel de vieillissement. Un Premier Grand Cru Classé au pedigree incontesté.',
    imageId: 'product-wine-1',
    category: 'Vin & Spiritueux Premium',
    certifications: ['BRC', 'IFS'],
    orderVolume: 'Min. 1 caisse (6 bouteilles)',
    positioning: ['Premium', 'Iconique'],
  },
  {
    id: 'prod-2',
    name: 'Champagne Veuve Clicquot Brut',
    description: 'Un équilibre parfait entre puissance, intensité aromatique et fraîcheur. Ce champagne est un symbole de l\'art de l\'assemblage de la Maison.',
    imageId: 'product-wine-2',
    category: 'Vin & Spiritueux Premium',
    certifications: ['BRC', 'IFS'],
    orderVolume: 'Min. 1 caisse (6 bouteilles)',
    positioning: ['Premium', 'Niche'],
  },
  {
    id: 'prod-3',
    name: 'Pesto Vegan Biologique de Provence',
    description: 'Un pesto délicieux et sain à base de basilic bio, de graines de tournesol et d\'huile d\'olive extra vierge. Sans produits laitiers et plein de saveur.',
    imageId: 'product-organic-1',
    category: 'Produits Biologiques & Sains',
    certifications: ['BRC', 'Certifié Bio'],
    orderVolume: 'Min. 1 carton (12 pots)',
    positioning: ['Bio', 'Vegan', 'Sans Allergènes'],
  },
  {
    id: 'prod-4',
    name: 'Crackers au Sarrasin Sans Gluten',
    description: 'Des crackers croustillants et sains à base de farine de sarrasin biologique. La base saine parfaite pour les fromages, les tartinades ou les pâtés.',
    imageId: 'product-organic-2',
    category: 'Produits Biologiques & Sains',
    certifications: ['IFS', 'Certifié Sans Gluten'],
    orderVolume: 'Min. 1 carton (24 boîtes)',
    positioning: ['Bio', 'Sans Allergènes'],
  },
  {
    id: 'prod-5',
    name: 'Foie Gras de Canard Entier du Sud-Ouest',
    description: 'Un foie gras de canard entier, préparé selon les méthodes traditionnelles du Sud-Ouest de la France pour garantir son goût authentique.',
    imageId: 'product-gourmet-1',
    category: 'Épicerie Fine & Premium',
    certifications: ['BRC', 'IFS'],
    orderVolume: 'Min. 1 carton (6 conserves)',
    positioning: ['Premium', 'Gourmet'],
  },
  {
    id: 'prod-6',
    name: 'Fromage Roquefort Artisanal',
    description: 'Un fromage bleu de brebis puissant et complexe du sud de la France. Affiné dans les caves naturelles de Roquefort-sur-Soulzon.',
    imageId: 'product-gourmet-2',
    category: 'Épicerie Fine & Premium',
    certifications: ['AOP', 'IFS'],
    orderVolume: 'Min. 1 meule (env. 2.9kg)',
    positioning: ['Premium', 'Niche', 'Gourmet'],
  },
  {
    id: 'prod-7',
    name: 'Sélection de Macarons Ladurée',
    description: 'Un assortiment des emblématiques macarons parisiens, avec une coque délicate et croustillante et une garniture onctueuse au ganache.',
    imageId: 'product-gourmet-3',
    category: 'Épicerie Fine & Premium',
    certifications: [],
    orderVolume: 'Nous consulter',
    positioning: ['Premium', 'Iconique'],
  },
  {
    id: 'prod-8',
    name: 'Huile d\'Olive Biologique de Provence',
    description: 'Huile d\'olive extra vierge pressée à froid des oliveraies ensoleillées de Provence, offrant un profil de saveur fruité et équilibré.',
    imageId: 'product-organic-3',
    category: 'Produits Biologiques & Sains',
    certifications: ['AOP', 'Certifié Bio'],
    orderVolume: 'Min. 1 carton (12 bouteilles)',
    positioning: ['Bio', 'Premium'],
  },
];

export const partners: Partner[] = [
  {
    id: 'partner-1',
    name: 'UK Logistics Pro',
    description: 'Spécialisé dans le transport à température contrôlée pour les produits alimentaires et les boissons à travers le Royaume-Uni.',
    logoId: 'partner-logo-1',
  },
  {
    id: 'partner-2',
    name: 'Britannia Imports',
    description: 'Un importateur britannique de premier plan avec une vaste expérience dans le dédouanement des produits agroalimentaires français.',
    logoId: 'partner-logo-2',
  },
  {
    id: 'partner-3',
    name: 'Gourmet Distributors UK',
    description: 'Mise en relation des producteurs de produits fins avec un réseau de détaillants et de restaurants haut de gamme.',
    logoId: 'partner-logo-3',
  },
  {
    id: 'partner-4',
    name: 'FreshForward Solutions',
    description: 'Experts en livraison du dernier kilomètre et en exécution du commerce électronique pour le secteur de l\'épicerie.',
    logoId: 'partner-logo-4',
  },
  {
    id: 'partner-5',
    name: 'Retail-Ready UK',
    description: 'Fourniture de services d\'emballage, d\'étiquetage et de conformité pour répondre aux normes des supermarchés britanniques.',
    logoId: 'partner-logo-5',
  },
  {
    id: 'partner-6',
    name: 'ColdChain Connect',
    description: 'Assurer l\'intégrité de vos produits réfrigérés et congelés de la France au consommateur britannique.',
    logoId: 'partner-logo-6',
  }
];

export function findImage(imageId: string) {
  return imageData.placeholderImages.find((img) => img.id === imageId);
}
