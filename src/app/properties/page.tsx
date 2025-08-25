import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PropertiesClient } from "./properties-client";
import { getProperties, allAmenities } from "@/lib/data";

export default function PropertiesPage() {
  const properties = getProperties();
  
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto max-w-7xl px-4 py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
                    Explore Our Properties
                </h1>
                <p className="mt-6 text-lg leading-8 text-muted-foreground">
                    Find the perfect place for your next adventure.
                </p>
            </div>
           <PropertiesClient properties={properties} amenities={allAmenities} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
