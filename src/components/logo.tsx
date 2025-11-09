import { Grape } from 'lucide-react';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 text-lg font-semibold ${className}`}>
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground">
        <Grape className="h-5 w-5" />
      </div>
      <span className="hidden sm:inline-block font-headline">UK Food Export Gateway</span>
    </div>
  );
}
