import Image from 'next/image';
import { partners, findImage } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function PartnersPage() {
  return (
    <div className="container px-4 py-12 md:px-6 md:py-16">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          Our Trusted Partners
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          We work with a network of logistics and import experts to ensure your products reach the UK market smoothly and efficiently.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {partners.map((partner) => {
          const partnerImage = findImage(partner.logoId);
          return (
            <Card key={partner.id} className="flex flex-col items-center p-6 text-center">
                <div className="relative h-20 w-40 mb-4">
                  {partnerImage && (
                    <Image
                      src={partnerImage.imageUrl}
                      alt={`${partner.name} logo`}
                      fill
                      className="object-contain"
                      sizes="160px"
                      data-ai-hint={partnerImage.imageHint}
                    />
                  )}
                </div>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{partner.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{partner.description}</CardDescription>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
