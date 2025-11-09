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
              Products
            </Link>
            <Link href="/partners" className="transition-colors hover:text-foreground">
              Partners
            </Link>
            <Link href="/login" className="transition-colors hover:text-foreground">
              Login
            </Link>
            <Link href="#" className="transition-colors hover:text-foreground">
              Contact
            </Link>
          </nav>
        </div>
        <div className="mt-6 border-t pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} UK Food Export Gateway. All rights reserved.</p>
          <p className="mt-1">A B2B platform connecting French producers with UK buyers.</p>
        </div>
      </div>
    </footer>
  );
}
