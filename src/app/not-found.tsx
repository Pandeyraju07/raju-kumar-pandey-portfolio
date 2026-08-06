import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <Container className="text-center">
        <p className="font-mono text-xs tracking-[0.28em] text-accent uppercase">404</p>
        <h1 className="mt-4 font-heading text-4xl font-semibold text-foreground sm:text-5xl">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          The page you&apos;re looking for doesn&apos;t exist or was moved.
        </p>
        <Button asChild className="mt-8">
          <Link href="/">Back home</Link>
        </Button>
      </Container>
    </main>
  );
}
