import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { type State, type Dealership, type Vehicle } from "@shared/schema";
import { SEOHead } from "@/components/seo-head";
import { VehicleCard } from "@/components/vehicle-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  ArrowLeft, 
  MapPin, 
  Building2, 
  Phone, 
  Mail,
  Users,
  Car,
  Navigation
} from "lucide-react";

export default function StateDetail() {
  const { slug } = useParams();
  
  const { data: state, isLoading: stateLoading, error } = useQuery<State>({
    queryKey: ["/api/states", slug],
  });

  const { data: dealerships, isLoading: dealershipsLoading } = useQuery<Dealership[]>({
    queryKey: ["/api/dealerships/state", state?.name],
    enabled: !!state,
  });

  const { data: vehicles } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles"],
  });

  const featuredVehicles = vehicles?.filter(v => v.isFeatured).slice(0, 3) || [];

  if (stateLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-ev-blue"></div>
      </div>
    );
  }

  if (error || !state) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">State Not Found</h1>
          <p className="text-gray-600 mb-6">The state you're looking for doesn't exist.</p>
          <Link href="/states">
            <Button className="bg-ev-blue hover:bg-blue-700">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to States
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["Place", "AutoDealer"],
    "name": `EVolution Neighborhood Electric Vehicle Dealers in ${state.name}`,
    "description": state.description,
    "address": {
      "@type": "PostalAddress",
      "addressRegion": state.name,
      "addressCountry": "United States"
    },
    "areaServed": {
      "@type": "State",
      "name": state.name,
      "addressCountry": "US"
    },
    "hasMap": `https://www.google.com/maps/search/EVolution+dealers+${state.name}`,
    "url": `https://evolutionnev.com/states/${state.slug}`,
    "sameAs": [
      `https://evolutionnev.com/states/${state.slug}`,
      `https://evolutionnev.com/dealerships`
    ],
    "numberOfLocationsinState": state.dealerCount,
    "containsPlace": dealerships?.map(dealership => ({
      "@type": "AutoDealer",
      "name": dealership.name,
      "telephone": dealership.phone,
      "email": dealership.email,
      "url": `https://evolutionnev.com/dealerships`,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": dealership.address,
        "addressLocality": dealership.city,
        "addressRegion": dealership.state,
        "addressCountry": "US"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": dealership.latitude,
        "longitude": dealership.longitude
      },
      "openingHours": "Mo-Fr 08:00-18:00, Sa 09:00-17:00",
      "paymentAccepted": ["Cash", "Credit Card", "Check", "Financing"],
      "currenciesAccepted": "USD"
    })) || []
  };

  return (
    <>
      <SEOHead
        title={`${state.name} Electric Vehicle Dealers | EVolution NEV ${state.abbreviation}`}
        description={`Find authorized EVolution electric vehicle dealers in ${state.name}. ${state.description} Get sales, service, and support across ${state.name}.`}
        keywords={`${state.name} electric vehicle dealers, ${state.name} NEV dealers, ${state.abbreviation} electric cars, EVolution ${state.name}`}
        structuredData={structuredData}
        canonical={`https://evolutionnev.com/states/${state.slug}`}
      />

      <div className="min-h-screen bg-gray-50">
        {/* Breadcrumb */}
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Link href="/" className="hover:text-ev-blue">Home</Link>
              <span>/</span>
              <Link href="/states" className="hover:text-ev-blue">States</Link>
              <span>/</span>
              <span className="text-ev-blue font-medium">{state.name}</span>
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="bg-ev-dark text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link href="/states">
              <Button variant="ghost" className="mb-6 text-white hover:bg-white/20">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to States
              </Button>
            </Link>

            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center mb-4">
                  <span className="text-6xl mr-4">{state.emoji}</span>
                  <div>
                    <h1 className="text-4xl lg:text-5xl font-bold">{state.name}</h1>
                    <p className="text-xl text-gray-300 mt-2">Electric Vehicle Dealers</p>
                  </div>
                </div>
                <p className="text-lg text-gray-300 max-w-3xl">
                  {state.description}
                </p>
              </div>
              <Badge className="bg-ev-orange text-white text-lg px-4 py-2">
                {state.abbreviation}
              </Badge>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-ev-blue mb-2">
                  {state.dealerCount}
                </div>
                <div className="text-gray-600">Authorized Dealers</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-ev-green mb-2">
                  {vehicles?.length || 33}
                </div>
                <div className="text-gray-600">Vehicle Models</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-ev-orange mb-2">
                  24/7
                </div>
                <div className="text-gray-600">Support Available</div>
              </CardContent>
            </Card>
          </div>

          {/* Dealerships */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-ev-dark mb-6 flex items-center">
              <Building2 className="mr-3" />
              Dealerships in {state.name}
            </h2>

            {dealershipsLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="animate-pulse">
                    <CardHeader>
                      <div className="h-6 bg-gray-300 rounded"></div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="h-4 bg-gray-300 rounded"></div>
                        <div className="h-4 bg-gray-300 rounded"></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : dealerships && dealerships.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {dealerships.map((dealership) => (
                  <Card key={dealership.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg text-ev-dark">{dealership.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <MapPin className="w-5 h-5 text-ev-blue mt-0.5 flex-shrink-0" />
                        <div className="text-sm text-gray-600">
                          <div>{dealership.address}</div>
                          <div>{dealership.city}, {dealership.state} {dealership.zipCode}</div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3">
                        <Phone className="w-5 h-5 text-ev-green flex-shrink-0" />
                        <a 
                          href={`tel:${dealership.phone}`}
                          className="text-sm text-gray-600 hover:text-ev-blue transition-colors"
                        >
                          {dealership.phone}
                        </a>
                      </div>

                      <div className="flex items-center space-x-3">
                        <Mail className="w-5 h-5 text-ev-orange flex-shrink-0" />
                        <a 
                          href={`mailto:${dealership.email}`}
                          className="text-sm text-gray-600 hover:text-ev-blue transition-colors truncate"
                        >
                          {dealership.email}
                        </a>
                      </div>

                      <div className="pt-4 border-t">
                        <div className="flex gap-2">
                          {dealership.latitude && dealership.longitude && (
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="flex-1"
                              onClick={() => {
                                window.open(
                                  `https://www.google.com/maps/dir/?api=1&destination=${dealership.latitude},${dealership.longitude}`,
                                  '_blank'
                                );
                              }}
                            >
                              <Navigation className="w-4 h-4 mr-2" />
                              Directions
                            </Button>
                          )}
                          <Button 
                            size="sm"
                            className="flex-1 bg-white text-ev-green hover:text-ev-orange border border-ev-green"
                            onClick={() => {
                              window.location.href = `tel:${dealership.phone}`;
                            }}
                          >
                            <Phone className="w-4 h-4 mr-2" />
                            Call
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-8 text-center">
                  <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">
                    Dealerships Coming Soon
                  </h3>
                  <p className="text-gray-500 mb-4">
                    We're working to establish authorized dealers in {state.name}.
                  </p>
                  <Link href="/contact">
                    <Button className="bg-ev-blue hover:bg-blue-700">
                      Get Notified
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </div>

          <Separator className="my-8" />

          {/* Featured Vehicles */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-ev-dark mb-6 flex items-center">
              <Car className="mr-3" />
              Available Vehicle Models
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredVehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>

            <div className="text-center mt-8">
              <Link href="/inventory">
                <Button size="lg" className="bg-ev-blue hover:bg-blue-700">
                  <Car className="w-4 h-4 mr-2" />
                  View All Vehicles
                </Button>
              </Link>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-ev-dark rounded-xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-4 text-white">Ready to Go Electric in {state.name}?</h2>
            <p className="text-lg mb-6 text-gray-300">
              Contact our {state.name} neighborhood electric vehicle dealers for expert advice and personalized service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-ev-orange hover:bg-orange-600 text-white">
                  <Phone className="w-4 h-4 mr-2" />
                  Contact Dealer
                </Button>
              </Link>
              <Link href="/inventory">
                <Button size="lg" className="bg-ev-green hover:bg-green-600 text-white">
                  <Car className="w-4 h-4 mr-2" />
                  Browse Vehicles
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
