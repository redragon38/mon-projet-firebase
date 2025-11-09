'use server';

import Image from 'next/image';
import Link from 'next/link';
import {
  Award,
  Leaf,
  Rocket,
  ArrowRight,
  UtensilsCrossed,
  Handshake,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { products, partners, findImage } from '@/lib/data';
import ProductCard from '@/components/product-card';

export default function Home() {
  const heroImage = findImage('hero-bg');
  const featuredProducts = products.slice(0, 4);
  const featuredPartners = partners.slice(0, 4);

  const trends = [
    {
      icon: <Leaf className="h-10 w-10" />,
      title: 'Santé & Éthique',
      description:
        'Répondez à la demande croissante au Royaume-Uni pour les produits biologiques, végétaliens et sans allergènes avec notre sélection.',
    },
    {
      icon: <Rocket className="h-10 w-10" />,
      title: 'Praticité',
      description:
        "Répondez aux besoins des consommateurs pressés avec des ingrédients et des solutions de repas français de haute qualité, prêts à l'emploi.",
    },
    {
      icon: <Award className="h-10 w-10" />,
      title: 'Premiumisation',
      description:
        "Présentez vos meilleurs produits artisanaux et gastronomiques à un marché britannique qui valorise la qualité et l'authenticité.",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-primary-foreground">
          <div className="container px-4 md:px-6">
            <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Partenariat E-commerce Agroalimentaire Royaume-Uni
            </h1>
            <p className="mt-6 max-w-3xl text-lg md:text-xl">
              La Qualité Française au Cœur de Votre Croissance.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/products">
                  Découvrir les Produits <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                <Link href="/#partners">Devenir Partenaire</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Trends Section */}
      <section className="bg-background py-16 sm:py-24">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Tirez parti des tendances clés du marché britannique
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Notre plateforme vous met en relation avec des produits parfaitement adaptés à ce que les consommateurs britanniques recherchent actuellement.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {trends.map((trend) => (
              <Card key={trend.title} className="text-center">
                <CardHeader className="items-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent">
                    {trend.icon}
                  </div>
                  <CardTitle className="font-headline text-2xl">{trend.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{trend.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="bg-secondary/50 py-16 sm:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            <div>
              <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                Produits Français en Vedette
              </h2>
              <p className="mt-2 text-lg text-muted-foreground">
                Une sélection de produits premium prêts pour le marché britannique.
              </p>
            </div>
            <Button asChild variant="link" className="text-accent hover:text-accent/90">
              <Link href="/products">
                Voir tous les produits <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      
      {/* Partner Section */}
      <section id="partners" className="py-16 sm:py-24">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <Handshake className="mx-auto h-12 w-12 text-accent" />
            <h2 className="font-headline mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Nos Partenaires Logistiques & d'Importation de Confiance
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Nous vous mettons en relation avec des partenaires recommandés basés au Royaume-Uni pour rationaliser votre processus d'exportation et assurer une entrée en douceur sur le marché.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
            {featuredPartners.map((partner) => {
              const partnerImage = findImage(partner.logoId);
              return (
                <div key={partner.id} className="flex justify-center">
                  {partnerImage && (
                    <Image
                      src={partnerImage.imageUrl}
                      alt={`Logo de ${partner.name}`}
                      width={160}
                      height={80}
                      className="object-contain"
                      data-ai-hint={partnerImage.imageHint}
                    />
                  )}
                </div>
              );
            })}
          </div>
           <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5">
              <Link href="/partners">
                Voir tous les partenaires
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
