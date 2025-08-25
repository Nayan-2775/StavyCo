import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto max-w-5xl px-4 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              About StaySavvy
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              We believe travel should be simple, personal, and unforgettable.
            </p>
          </div>
          <div className="my-12">
            <Image
              src="https://placehold.co/1200x500.png"
              alt="Team photo"
              data-ai-hint="diverse team working"
              width={1200}
              height={500}
              className="rounded-lg object-cover"
            />
          </div>
          <div className="prose prose-lg mx-auto max-w-3xl text-foreground">
            <h2 className="text-3xl font-bold">Our Mission</h2>
            <p>
              At StaySavvy, our mission is to connect travelers with their perfect accommodations, creating a seamless booking experience from start to finish. We leverage cutting-edge technology, including artificial intelligence, to provide personalized recommendations and help you discover hidden gems around the world.
            </p>
            <h2 className="text-3xl font-bold">Our Story</h2>
            <p>
              Founded by a group of passionate travelers, StaySavvy was born out of a desire to make finding the perfect vacation rental easier. We were tired of endless scrolling and generic search results. We envisioned a smarter platform that understands individual travel styles and preferences. Today, StaySavvy is a thriving community of hosts and guests, all sharing a love for exploration and authentic travel experiences.
            </p>
            <h2 className="text-3xl font-bold">Why Choose Us?</h2>
            <p>
              We combine a vast selection of unique properties with intelligent tools to make your travel planning effortless. Our commitment to quality, transparency, and customer satisfaction sets us apart. Whether you're looking for a chic city loft or a secluded beach villa, StaySavvy is your trusted partner in creating lasting memories.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
