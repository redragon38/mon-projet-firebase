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
          Producer Dashboard
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Welcome! Here you can manage your products and view contact requests.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>
            Full dashboard functionality, including product management and analytics, is under construction.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            This area will soon allow you to upload new products, update existing listings, and manage your company profile.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
