"use client";

import { useState, useMemo } from "react";
import type { Property } from "@/lib/types";
import { PropertyCard } from "@/components/property-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface AmenityInfo {
    id: string;
    name: string;
}

interface PropertiesClientProps {
  properties: Property[];
  amenities: AmenityInfo[];
}

export function PropertiesClient({ properties, amenities }: PropertiesClientProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesSearch = property.name.toLowerCase().includes(searchTerm.toLowerCase()) || property.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPrice = property.pricePerNight >= priceRange[0] && property.pricePerNight <= priceRange[1];
      const matchesAmenities = selectedAmenities.every(amenityId => 
        property.amenities.some(propAmenity => propAmenity.name === amenities.find(a => a.id === amenityId)?.name)
      );
      return matchesSearch && matchesPrice && matchesAmenities;
    });
  }, [searchTerm, priceRange, selectedAmenities, properties, amenities]);
  
  const handleAmenityChange = (amenityId: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenityId)
        ? prev.filter(id => id !== amenityId)
        : [...prev, amenityId]
    );
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
      <aside className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Filter Properties</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label>Search by name or location</Label>
               <div className="relative mt-2">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                    <Input
                      type="text"
                      placeholder="e.g. Beachfront Villa"
                      className="w-full pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
            </div>
            <div>
              <Label>Price Range</Label>
              <div className="mt-4">
                <Slider
                  min={0}
                  max={1000}
                  step={10}
                  value={priceRange}
                  onValueChange={(value) => setPriceRange(value)}
                />
                <div className="mt-2 flex justify-between text-sm text-muted-foreground">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1]}</span>
                </div>
              </div>
            </div>
            <div>
              <Label>Amenities</Label>
              <div className="mt-2 space-y-2">
                {amenities.map(amenity => (
                  <div key={amenity.id} className="flex items-center space-x-2">
                    <Checkbox 
                      id={amenity.id}
                      onCheckedChange={() => handleAmenityChange(amenity.id)}
                      checked={selectedAmenities.includes(amenity.id)}
                    />
                    <Label htmlFor={amenity.id} className="font-normal">{amenity.name}</Label>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </aside>
      <section className="lg:col-span-3">
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
            <Card className="flex items-center justify-center h-96">
                <p className="text-muted-foreground">No properties match your criteria.</p>
            </Card>
        )}
      </section>
    </div>
  );
}
