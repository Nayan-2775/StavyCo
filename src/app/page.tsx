import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Calendar as CalendarIcon, Users } from "lucide-react";
import { getFeaturedProperties } from "@/lib/data";
import { PropertyCard } from "@/components/property-card";

export default function Home() {
  const featuredProperties = getFeaturedProperties();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative h-[60vh] w-full">
          <Image
            src="https://placehold.co/1920x1080.png"
            alt="Hero image of a beautiful vacation home"
            data-ai-hint="beautiful vacation home"
            layout="fill"
            objectFit="cover"
            className="brightness-50"
          />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
            <h1 className="mb-4 text-5xl font-bold md:text-7xl">
              Find Your Perfect Stay
            </h1>
            <p className="mb-8 max-w-2xl text-lg md:text-xl">
              Book your next getaway with StaySavvy. Unforgettable experiences await.
            </p>
            <Card className="w-full max-w-4xl bg-white/20 p-4 backdrop-blur-sm">
              <CardContent className="p-0">
                <form className="grid grid-cols-1 items-center gap-4 md:grid-cols-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                    <Input
                      type="text"
                      placeholder="Where are you going?"
                      className="w-full pl-10 text-black"
                    />
                  </div>
                  <div className="relative">
                    <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                    <Input
                      type="text"
                      placeholder="Check-in - Check-out"
                      className="w-full pl-10 text-black"
                    />
                  </div>
                   <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                    <Input
                      type="text"
                      placeholder="Add guests"
                      className="w-full pl-10 text-black"
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full bg-accent hover:bg-accent/80 text-accent-foreground">
                    <Search className="mr-2" size={20} />
                    Search
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="featured-properties" className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <h2 className="mb-12 text-center text-4xl font-bold">
              Featured Properties
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
