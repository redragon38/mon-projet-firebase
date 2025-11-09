'use client';

import { useState } from 'react';
import type { Category } from '@/lib/definitions';
import { products, categories } from '@/lib/data';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/product-card';
import { cn } from '@/lib/utils';

export default function ProductsPage() {
  const [activeFilter, setActiveFilter] = useState<Category | 'All'>('All');

  const filteredProducts =
    activeFilter === 'All'
      ? products
      : products.filter((p) => p.category === activeFilter);

  const allCategories: (Category | 'All')[] = ['All', ...categories];

  return (
    <div className="container px-4 py-12 md:px-6 md:py-16">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          Our Product Catalogue
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Explore a curated selection of premium French products ready for the UK market.
        </p>
      </div>

      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {allCategories.map((category) => (
          <Button
            key={category}
            variant={activeFilter === category ? 'default' : 'outline'}
            onClick={() => setActiveFilter(category)}
            className={cn("transition-all", activeFilter === category && "bg-accent text-accent-foreground hover:bg-accent/90")}
          >
            {category}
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
          <p className="text-muted-foreground">No products found in this category.</p>
        </div>
      )}
    </div>
  );
}
