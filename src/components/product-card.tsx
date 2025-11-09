'use server';

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/definitions';
import { findImage } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const image = findImage(product.imageId);

  return (
    <Card className="flex h-full transform flex-col overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
      <Link href={`/products/${product.id}`} className="flex h-full flex-col">
        <div className="relative h-56 w-full">
          {image ? (
            <Image
              src={image.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              data-ai-hint={image.imageHint}
            />
          ) : (
            <div className="h-full w-full bg-muted" />
          )}
        </div>
        <CardHeader>
          <Badge variant="secondary" className="mb-2 w-fit">{product.category}</Badge>
          <CardTitle className="font-headline text-xl leading-tight">
            {product.name}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-grow flex-col justify-between">
          <div>
            <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
              {product.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {product.positioning.map((pos) => (
                <Badge key={pos} variant="outline">
                  {pos}
                </Badge>
              ))}
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm font-semibold text-accent">
            Voir les détails <ArrowRight className="ml-1 h-4 w-4" />
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
