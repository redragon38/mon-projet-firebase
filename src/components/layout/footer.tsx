import Link from 'next/link';
import { Logo } from '@/components/logo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-secondary/50">
      <div className="container px-4 py-8 md:px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <Link href="/">
            <Logo />
          </Link>
          <nav className="flex flex-wrap justify-center gap-4 text-sm font-medium text-muted-foreground sm:gap-6">
            <Link href="/products" className="transition-colors hover:text-foreground">
              Produits
            </Link>
            <Link href="/partners" className="transition-colors hover:text-foreground">
              Partenaires
            </Link>
            <Link href="/login" className="transition-colors hover:text-foreground">
              Connexion
            </Link>
            <Link href="/contact" className="transition-colors hover:text-foreground">
              Contact
            </Link>
          </nav>
        </div>
        <div className="mt-6 border-t pt-6 text-center text-sm text-muted-foreground">
           <div className="flex justify-center gap-4">
             <Link href="/legal" className="transition-colors hover:text-foreground">
                Mentions Légales
              </Link>
              <Link href="/privacy" className="transition-colors hover:text-foreground">
                Politique de Confidentialité
              </Link>
           </div>
          <p className="mt-4">&copy; {currentYear} Passerelle d'Exportation Alimentaire pour le Royaume-Uni. Tous droits réservés.</p>
          <p className="mt-1">Une plateforme B2B connectant les producteurs français aux acheteurs britanniques.</p>
        </div>
      </div>
    </footer>
  );
}
