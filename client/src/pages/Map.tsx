import { useEffect, useRef } from "react";
import { MapView } from "@/components/Map";
import { trpc } from "@/lib/trpc";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

export default function Map() {
  const mapRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const { data: destinations } = trpc.destinations.list.useQuery();

  const handleMapReady = (map: google.maps.Map) => {
    mapRef.current = map;
    
    if (destinations && destinations.length > 0) {
      // Clear existing markers
      markersRef.current.forEach(marker => marker.setMap(null));
      markersRef.current = [];

      // Add markers for each destination
      destinations.forEach((destination: any) => {
        const lat = parseFloat(destination.latitude);
        const lng = parseFloat(destination.longitude);

        const marker = new google.maps.Marker({
          position: { lat, lng },
          map,
          title: destination.name,
        });

        // Create info window
        const infoWindow = new google.maps.InfoWindow({
          content: `
            <div style="padding: 10px; max-width: 250px;">
              <h3 style="margin: 0 0 5px 0; font-weight: bold;">${destination.name}</h3>
              <p style="margin: 0 0 10px 0; font-size: 12px; color: #666;">${destination.country}</p>
              ${destination.description ? `<p style="margin: 0 0 10px 0; font-size: 13px;">${destination.description}</p>` : ''}
              <a href="/posts?destination=${destination.id}" style="color: #1E5A96; text-decoration: none; font-weight: 500;">查看相关故事 →</a>
            </div>
          `,
        });

        marker.addListener("click", () => {
          infoWindow.open(map, marker);
        });

        markersRef.current.push(marker);
      });

      // Fit bounds to show all markers
      if (markersRef.current.length > 0) {
        const bounds = new google.maps.LatLngBounds();
        markersRef.current.forEach(marker => {
          bounds.extend(marker.getPosition()!);
        });
        map.fitBounds(bounds);
      }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 py-12">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary">世界地图</h1>
          <p className="text-lg text-muted-foreground">
            探索我们已访问的所有目的地
          </p>
        </div>
      </div>

      {/* Map and sidebar */}
      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Map */}
          <div className="lg:col-span-3">
            <MapView onMapReady={handleMapReady} />
          </div>

          {/* Destinations list */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold mb-4 text-primary">已访问地点</h2>
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {destinations && destinations.length > 0 ? (
                destinations.map((destination: any) => (
                  <Card key={destination.id} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm mb-1">{destination.name}</h3>
                          <p className="text-xs text-muted-foreground mb-2">{destination.country}</p>
                          <Link href={`/posts?destination=${destination.id}`}>
                            <Button size="sm" variant="ghost" className="text-accent p-0 h-auto">
                              查看故事
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <p className="text-muted-foreground text-sm">暂无已访问地点</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
