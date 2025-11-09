import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function DashboardPage() {
  return (
    <div className="container px-4 py-12 md:px-6 md:py-16">
      <div className="mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          Tableau de Bord Producteur
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Bienvenue ! Ici, vous pouvez gérer vos produits et voir les demandes de contact.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Bientôt Disponible</CardTitle>
          <CardDescription>
            Les fonctionnalités complètes du tableau de bord, y compris la gestion des produits et les analyses, sont en cours de construction.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            Cet espace vous permettra bientôt de télécharger de nouveaux produits, de mettre à jour les listes existantes et de gérer le profil de votre entreprise.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
