import Link from "next/link";
import Image from "next/image";
import type { Property } from "@/lib/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star } from "lucide-react";
import { Button } from "./ui/button";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Card className="flex h-full flex-col overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="p-0">
        <div className="relative h-60 w-full">
          <Image
            src={property.images[0]}
            alt={`Image of ${property.name}`}
            data-ai-hint="house exterior"
            layout="fill"
            objectFit="cover"
          />
          <Badge variant="secondary" className="absolute right-3 top-3">${property.pricePerNight}/night</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <CardTitle className="mb-2 text-xl font-headline">
          <Link href={`/properties/${property.id}`} className="hover:text-primary transition-colors">
            {property.name}
          </Link>
        </CardTitle>
        <div className="flex items-center text-sm text-muted-foreground">
          <MapPin size={16} className="mr-1" />
          <span>{property.location}</span>
        </div>
        <p className="mt-2 text-sm text-foreground/80 line-clamp-2">{property.description}</p>
      </CardContent>
      <CardFooter className="flex justify-between p-4 pt-0">
        <div className="flex items-center gap-1">
          <Star className="text-yellow-400 fill-yellow-400" size={18} />
          <span className="font-bold">{property.rating}</span>
          <span className="text-sm text-muted-foreground">({property.reviews.length} reviews)</span>
        </div>
        <Button asChild size="sm">
          <Link href={`/properties/${property.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
