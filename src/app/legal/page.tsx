import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LegalPage() {
  return (
    <div className="container px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl mb-8 text-center">
          Mentions Légales
        </h1>
        
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>1. Informations sur l'éditeur</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              [Nom de l'entreprise]<br />
              [Forme juridique]<br />
              [Adresse du siège social]<br />
              [Numéro de téléphone]<br />
              [Adresse e-mail]<br />
              [Numéro d'immatriculation au RCS]<br />
              [Capital social]<br />
              Directeur de la publication : [Nom du directeur]
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>2. Hébergement du site</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Le site est hébergé par Google Cloud Platform.<br />
              Google LLC<br />
              1600 Amphitheatre Parkway<br />
              Mountain View, CA 94043, USA
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>3. Propriété intellectuelle</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
