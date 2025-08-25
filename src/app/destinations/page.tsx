import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { DestinationsClient } from "./destinations-client";
import { Sparkles } from "lucide-react";

export default function DestinationsPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1 bg-secondary/40">
        <div className="container mx-auto max-w-5xl px-4 py-16">
          <div className="text-center">
            <Sparkles className="mx-auto h-12 w-12 text-primary" />
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
              AI-Powered Destination Suggestions
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Tell us what you like, and our AI will find the perfect getaway for you.
            </p>
          </div>
          <div className="mt-12">
            <DestinationsClient />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
