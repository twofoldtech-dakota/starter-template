import Link from "next/link";
import { Button } from "@repo/ui";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-8">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight">Starter Template</h1>
        <p className="max-w-md text-lg text-muted-foreground">
          A fullstack TypeScript monorepo with Next.js, Drizzle, Better Auth, and more.
        </p>
      </div>
      <div className="flex gap-4">
        <Link href="/sign-in">
          <Button variant="outline">Sign In</Button>
        </Link>
        <Link href="/sign-up">
          <Button>Get Started</Button>
        </Link>
      </div>
    </main>
  );
}
