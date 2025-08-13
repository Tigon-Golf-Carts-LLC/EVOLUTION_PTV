import { Link } from "wouter";
import { type Vehicle } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAnalyticsEvents } from "@/hooks/use-analytics";

interface VehicleCardProps {
  vehicle: Vehicle;
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  const analytics = useAnalyticsEvents();
  
  const handleViewDetails = () => {
    // Track vehicle card interaction
    analytics.trackVehicleInterest(vehicle.name, vehicle.price, 'card_click');
  };

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow group">
      <div className="aspect-square overflow-hidden">
        <img 
          src={vehicle.imageUrl} 
          alt={`${vehicle.name} - ${vehicle.description}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-bold text-ev-dark mb-2">{vehicle.name}</h3>
        <p className="text-gray-600 mb-4 line-clamp-3">{vehicle.description}</p>
        
        <div className="flex justify-between items-center mb-4">
          <div>
            <span className="text-2xl font-bold text-ev-blue">
              ${vehicle.price.toLocaleString()}
            </span>
            <p className="text-sm text-gray-500">Starting MSRP</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-ev-blue font-semibold">{vehicle.range}</p>
            <p className="text-xs text-gray-500">Range per charge</p>
          </div>
        </div>
        
        <div className="flex gap-2 mb-4 flex-wrap">
          {vehicle.features?.map((feature, index) => (
            <Badge 
              key={index} 
              variant="secondary"
              className={`text-xs ${
                feature.toLowerCase().includes('eco') ? 'bg-ev-blue text-white' :
                feature.toLowerCase().includes('performance') ? 'bg-ev-orange text-white' :
                feature.toLowerCase().includes('lithium') ? 'bg-ev-blue text-white' :
                feature.toLowerCase().includes('hydraulic') ? 'bg-ev-orange text-white' :
                'bg-gray-600 text-white'
              }`}
            >
              {feature}
            </Badge>
          )) || []}
        </div>
        
        <Link href={`/inventory/${vehicle.slug}`}>
          <Button 
            onClick={handleViewDetails}
            className="btn-full bg-white text-ev-blue hover:text-ev-orange border border-ev-blue"
          >
            View Details
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
