'use client';

import { useState } from 'react';
import type { Category } from '@/lib/definitions';
import { products, categories } from '@/lib/data';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/product-card';
import { cn } from '@/lib/utils';

export default function ProductsPage() {
  const [activeFilter, setActiveFilter] = useState<Category | 'All'>('All');
  const allCategories: (Category | 'All')[] = ['Tous', ...categories];
  const [displayActiveFilter, setDisplayActiveFilter] = useState<string>('Tous');


  const filteredProducts =
    activeFilter === 'All'
      ? products
      : products.filter((p) => p.category === activeFilter);


  const handleFilterClick = (category: Category | 'All', displayCategory: string) => {
    setActiveFilter(category);
    setDisplayActiveFilter(displayCategory);
  };

  return (
    <div className="container px-4 py-12 md:px-6 md:py-16">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          Notre Catalogue de Produits
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Découvrez une sélection de produits français premium prêts pour le marché britannique.
        </p>
      </div>

      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {allCategories.map((category) => (
          <Button
            key={category}
            variant={displayActiveFilter === (category === 'All' ? 'Tous' : category) ? 'default' : 'outline'}
            onClick={() => handleFilterClick(category, category === 'All' ? 'Tous' : category)}
            className={cn("transition-all", displayActiveFilter === (category === 'All' ? 'Tous' : category) && "bg-accent text-accent-foreground hover:bg-accent/90")}
          >
            {category === 'All' ? 'Tous' : category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
       {filteredProducts.length === 0 && (
        <div className="col-span-full text-center py-16">
          <p className="text-muted-foreground">Aucun produit trouvé dans cette catégorie.</p>
        </div>
      )}
    </div>
  );
}
