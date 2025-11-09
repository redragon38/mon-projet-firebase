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
    description: 'An exceptional Pauillac, celebrated for its elegance, complexity, and remarkable aging potential. A First Growth wine of undisputed pedigree.',
    imageId: 'product-wine-1',
    category: 'Vin & Spiritueux Premium',
    certifications: ['BRC', 'IFS'],
    orderVolume: 'Min. 1 case (6 bottles)',
    positioning: ['Premium', 'Iconic'],
  },
  {
    id: 'prod-2',
    name: 'Veuve Clicquot Brut Champagne',
    description: 'A perfect balance of strength, aromatic intensity, and freshness. This Champagne is a symbol of the House\'s art of blending.',
    imageId: 'product-wine-2',
    category: 'Vin & Spiritueux Premium',
    certifications: ['BRC', 'IFS'],
    orderVolume: 'Min. 1 case (6 bottles)',
    positioning: ['Premium', 'Niche'],
  },
  {
    id: 'prod-3',
    name: 'Organic Vegan Pesto from Provence',
    description: 'A delicious and healthy pesto made with organic basil, sunflower seeds, and extra virgin olive oil. Dairy-free and full of flavor.',
    imageId: 'product-organic-1',
    category: 'Produits Biologiques & Sains',
    certifications: ['BRC', 'Organic Certified'],
    orderVolume: 'Min. 1 carton (12 jars)',
    positioning: ['Bio', 'Vegan', 'Sans Allergènes'],
  },
  {
    id: 'prod-4',
    name: 'Gluten-Free Buckwheat Crackers',
    description: 'Crispy, wholesome crackers made from organic buckwheat flour. The perfect healthy base for cheeses, spreads, or pâtés.',
    imageId: 'product-organic-2',
    category: 'Produits Biologiques & Sains',
    certifications: ['IFS', 'Gluten-Free Certified'],
    orderVolume: 'Min. 1 carton (24 boxes)',
    positioning: ['Bio', 'Sans Allergènes'],
  },
  {
    id: 'prod-5',
    name: 'Duck Foie Gras Entier du Sud-Ouest',
    description: 'A whole duck foie gras, prepared according to traditional methods in the Southwest of France to guarantee its authentic taste.',
    imageId: 'product-gourmet-1',
    category: 'Épicerie Fine & Premium',
    certifications: ['BRC', 'IFS'],
    orderVolume: 'Min. 1 carton (6 tins)',
    positioning: ['Premium', 'Gourmet'],
  },
  {
    id: 'prod-6',
    name: 'Artisanal Roquefort Cheese',
    description: 'A powerful and complex sheep milk blue cheese from the south of France. Matured in the natural caves of Roquefort-sur-Soulzon.',
    imageId: 'product-gourmet-2',
    category: 'Épicerie Fine & Premium',
    certifications: ['AOP', 'IFS'],
    orderVolume: 'Min. 1 wheel (approx. 2.9kg)',
    positioning: ['Premium', 'Niche', 'Gourmet'],
  },
  {
    id: 'prod-7',
    name: 'Ladurée Macaron Selection',
    description: 'An assortment of the iconic Parisian macarons, featuring a delicate and crisp shell with a smooth, ganache filling.',
    imageId: 'product-gourmet-3',
    category: 'Épicerie Fine & Premium',
    certifications: [],
    orderVolume: 'Inquire for details',
    positioning: ['Premium', 'Iconic'],
  },
  {
    id: 'prod-8',
    name: 'Organic Olive Oil from Provence',
    description: 'Cold-pressed extra virgin olive oil from the sun-drenched groves of Provence, offering a fruity and balanced flavor profile.',
    imageId: 'product-organic-3',
    category: 'Produits Biologiques & Sains',
    certifications: ['AOP', 'Organic Certified'],
    orderVolume: 'Min. 1 carton (12 bottles)',
    positioning: ['Bio', 'Premium'],
  },
];

export const partners: Partner[] = [
  {
    id: 'partner-1',
    name: 'UK Logistics Pro',
    description: 'Specializing in temperature-controlled transport for food and beverage products across the UK.',
    logoId: 'partner-logo-1',
  },
  {
    id: 'partner-2',
    name: 'Britannia Imports',
    description: 'A leading UK importer with extensive experience in navigating customs for French agro-food products.',
    logoId: 'partner-logo-2',
  },
  {
    id: 'partner-3',
    name: 'Gourmet Distributors UK',
    description: 'Connecting fine food producers with a network of premium retailers and restaurants.',
    logoId: 'partner-logo-3',
  },
  {
    id: 'partner-4',
    name: 'FreshForward Solutions',
    description: 'Experts in last-mile delivery and e-commerce fulfillment for the grocery sector.',
    logoId: 'partner-logo-4',
  },
  {
    id: 'partner-5',
    name: 'Retail-Ready UK',
    description: 'Providing packaging, labeling, and compliance services to meet UK supermarket standards.',
    logoId: 'partner-logo-5',
  },
  {
    id: 'partner-6',
    name: 'ColdChain Connect',
    description: 'Ensuring the integrity of your chilled and frozen products from France to the UK consumer.',
    logoId: 'partner-logo-6',
  }
];

export function findImage(imageId: string) {
  return imageData.placeholderImages.find((img) => img.id === imageId);
}
