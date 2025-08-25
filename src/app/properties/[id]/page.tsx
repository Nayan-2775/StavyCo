import { getPropertyById } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Calendar, Users, Star, MapPin, Wifi, Utensils, Tv, Waves, ParkingSquare, Snowflake, PawPrint, Dumbbell } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const iconMap: { [key: string]: React.ElementType } = {
  Wifi,
  Utensils,
  Tv,
  Waves,
  ParkingSquare,
  Snowflake,
  PawPrint,
  Dumbbell
};


export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const property = getPropertyById(params.id);

  if (!property) {
    notFound();
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1 bg-secondary/40">
        <div className="container mx-auto max-w-6xl px-4 py-12">
          {/* Image Carousel */}
          <Carousel className="w-full mb-8">
            <CarouselContent>
              {property.images.map((src, index) => (
                <CarouselItem key={index}>
                  <Card className="overflow-hidden">
                    <div className="relative h-[500px]">
                      <Image 
                        src={src} 
                        alt={`${property.name} view ${index + 1}`} 
                        layout="fill" 
                        objectFit="cover"
                        data-ai-hint="hotel room interior"
                      />
                    </div>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-4" />
            <CarouselNext className="absolute right-4" />
          </Carousel>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              {/* Header */}
              <div className="mb-6">
                <h1 className="text-4xl font-bold md:text-5xl">{property.name}</h1>
                <div className="mt-2 flex items-center gap-4 text-muted-foreground">
                    <div className="flex items-center gap-1">
                        <MapPin size={16} />
                        <span>{property.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Star size={16} className="text-yellow-500" />
                        <span>{property.rating} ({property.reviews.length} reviews)</span>
                    </div>
                </div>
              </div>
              
              <Separator />

              {/* Description */}
              <div className="py-8">
                <h2 className="text-2xl font-semibold mb-4">About this place</h2>
                <p className="text-foreground/80 leading-relaxed">{property.longDescription}</p>
              </div>

              <Separator />

              {/* Amenities */}
              <div className="py-8">
                <h2 className="text-2xl font-semibold mb-4">What this place offers</h2>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {property.amenities.map((amenity) => {
                    const Icon = typeof amenity.icon === 'string' ? iconMap[amenity.icon] : amenity.icon;
                    return Icon ? (
                      <div key={amenity.name} className="flex items-center gap-3">
                        <Icon className="h-5 w-5 text-primary" />
                        <span>{amenity.name}</span>
                      </div>
                    ) : null
                  })}
                </div>
              </div>

              <Separator />
              
              {/* Reviews */}
              <div className="py-8">
                <h2 className="text-2xl font-semibold mb-6">Reviews</h2>
                <div className="space-y-6">
                  {property.reviews.map((review) => (
                    <div key={review.id} className="flex gap-4">
                      <Avatar>
                        <AvatarImage src={review.avatar} data-ai-hint="person avatar" />
                        <AvatarFallback>{review.author.substring(0,2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                            <h4 className="font-semibold">{review.author}</h4>
                            <span className="text-xs text-muted-foreground">{review.date}</span>
                        </div>
                         <div className="flex items-center gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={16} className={i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/50"} />
                          ))}
                        </div>
                        <p className="mt-2 text-sm text-foreground/80">{review.comment}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Booking Card */}
            <aside className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>
                    <span className="text-3xl font-bold">${property.pricePerNight}</span>
                    <span className="text-base font-normal text-muted-foreground"> / night</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" className="justify-start text-left font-normal">
                      <Calendar className="mr-2 h-4 w-4" />
                      Check in
                    </Button>
                     <Button variant="outline" className="justify-start text-left font-normal">
                      <Calendar className="mr-2 h-4 w-4" />
                      Check out
                    </Button>
                  </div>
                  <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <Users className="mr-2 h-4 w-4" />
                      Guests
                  </Button>
                  <Button size="lg" className="w-full">Book Now</Button>
                   <p className="text-xs text-center text-muted-foreground">You won't be charged yet</p>
                </CardContent>
              </Card>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
