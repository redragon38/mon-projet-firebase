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
      title: 'Health & Ethics',
      description:
        'Tap into the growing UK demand for organic, vegan, and allergen-free products with our curated selection.',
    },
    {
      icon: <Rocket className="h-10 w-10" />,
      title: 'Convenience',
      description:
        'Meet the needs of busy consumers with high-quality, ready-to-use French ingredients and meal solutions.',
    },
    {
      icon: <Award className="h-10 w-10" />,
      title: 'Premiumisation',
      description:
        'Showcase your finest artisanal and gourmet products to a UK market that values quality and authenticity.',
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
              UK Food & Drink E-commerce Partnership
            </h1>
            <p className="mt-6 max-w-3xl text-lg md:text-xl">
              French Quality at the Heart of Your Growth.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/products">
                  Discover Products <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                <Link href="/#partners">Become a Partner</Link>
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
              Leverage Key UK Market Trends
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Our platform connects you with products perfectly aligned with what
              UK consumers are looking for right now.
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
                Featured French Products
              </h2>
              <p className="mt-2 text-lg text-muted-foreground">
                A selection of premium products ready for the UK market.
              </p>
            </div>
            <Button asChild variant="link" className="text-accent hover:text-accent/90">
              <Link href="/products">
                View All Products <ArrowRight className="ml-2" />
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
              Our Trusted Logistics & Import Partners
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We connect you with recommended UK-based partners to streamline your export process and ensure a smooth market entry.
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
                      alt={`${partner.name} logo`}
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
                See All Partners
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
