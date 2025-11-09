import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivacyPolicyPage() {
  return (
    <div className="container px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl mb-8 text-center">
          Politique de Confidentialité
        </h1>

        <p className="text-center text-muted-foreground mb-12">
          Dernière mise à jour : [Date]
        </p>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Introduction</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Cette politique de confidentialité décrit nos politiques et procédures sur la collecte, l'utilisation et la divulgation de vos informations lorsque vous utilisez le service et vous informe sur vos droits à la vie privée et comment la loi vous protège. Nous utilisons vos données personnelles pour fournir et améliorer le service. En utilisant le service, vous acceptez la collecte et l'utilisation d'informations conformément à cette politique de confidentialité.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Collecte et Utilisation de vos Données Personnelles</CardTitle>
            </CardHeader>
            <CardContent>
              <h3 className="font-semibold mb-2">Types de Données Collectées</h3>
              <p className="text-muted-foreground">
                Données Personnelles : Lors de l'utilisation de notre service, nous pouvons vous demander de nous fournir certaines informations personnelles identifiables qui peuvent être utilisées pour vous contacter ou vous identifier. Les informations personnelles identifiables peuvent inclure, mais ne sont pas limitées à : l'adresse e-mail, le nom et le prénom, le numéro de téléphone, les données d'utilisation.
              </p>
            </CardContent>
          </Card>

           <Card>
            <CardHeader>
              <CardTitle>Contactez-nous</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Si vous avez des questions sur cette politique de confidentialité, vous pouvez nous contacter : [Votre email de contact]
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
