import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { type State, type Dealership, type Vehicle } from "@shared/schema";
import { SEOHead } from "@/components/seo-head";
import { VehicleCard } from "@/components/vehicle-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Flag, 
  MapPin, 
  Building2, 
  Users,
  Car,
  Phone,
  TrendingUp,
  Shield,
  Leaf
} from "lucide-react";

export default function USA() {
  const { data: states, isLoading: statesLoading } = useQuery<State[]>({
    queryKey: ["/api/states"],
  });

  const { data: dealerships, isLoading: dealershipsLoading } = useQuery<Dealership[]>({
    queryKey: ["/api/dealerships"],
  });

  const { data: vehicles } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles"],
  });

  const featuredVehicles = vehicles?.filter(v => v.isFeatured) || [];
  const totalDealers = states?.reduce((sum, state) => sum + state.dealerCount, 0) || 0;
  const topStates = states?.sort((a, b) => b.dealerCount - a.dealerCount).slice(0, 8) || [];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "EVolution Neighborhood Electric Vehicles USA",
    "description": "Nationwide electric vehicle dealer network across all 50 US states",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "US"
    },
    "areaServed": {
      "@type": "Country",
      "name": "United States"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Electric Vehicle Models",
      "itemListElement": featuredVehicles.map(vehicle => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Car",
          "name": vehicle.name,
          "description": vehicle.description
        }
      }))
    }
  };

  return (
    <>
      <SEOHead
        title="EVolution Neighborhood Electric Vehicles USA | Nationwide NEV Dealer Network"
        description="Discover EVolution's nationwide neighborhood electric vehicle network across all 50 US states. Find authorized dealers, service centers, and premium NEVs nationwide."
        keywords="USA neighborhood electric vehicle dealers, nationwide NEV network, electric cars America, EVolution USA dealers"
        structuredData={structuredData}
        canonical="https://evolutionnev.com/usa"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-ev-blue to-blue-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <div className="flex items-center justify-center mb-6">
                <Flag className="w-12 h-12 mr-4" />
                <h1 className="text-4xl lg:text-6xl font-bold">EVolution Neighborhood Electric Vehicles USA</h1>
              </div>
              <p className="text-xl lg:text-2xl text-gray-200 max-w-4xl mx-auto leading-relaxed">
                Leading America's neighborhood electric vehicle revolution with premium EVolution NEVs 
                available coast to coast across all 50 states.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* National Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-ev-blue mb-2">50</div>
                <div className="text-gray-600">States Covered</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-ev-green mb-2">
                  {statesLoading ? "..." : totalDealers}
                </div>
                <div className="text-gray-600">Authorized Dealers</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-ev-orange mb-2">
                  {vehicles?.length || 0}
                </div>
                <div className="text-gray-600">Vehicle Models</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-ev-blue mb-2">24/7</div>
                <div className="text-gray-600">Support Network</div>
              </CardContent>
            </Card>
          </div>

          {/* Why Choose EVolution USA */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-ev-dark mb-4">
                Why EVolution Leads America's Electric Future
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From coast to coast, EVolution is transforming American transportation with 
                sustainable, reliable, and affordable electric mobility solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardContent className="p-8">
                  <div className="bg-ev-green text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Leaf className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-ev-dark mb-4">Environmental Leadership</h3>
                  <p className="text-gray-600">
                    Zero emissions technology helping America achieve carbon neutrality goals 
                    while preserving our natural landscapes for future generations.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="p-8">
                  <div className="bg-ev-blue text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-ev-dark mb-4">Economic Growth</h3>
                  <p className="text-gray-600">
                    Supporting American jobs and economic growth through domestic manufacturing 
                    partnerships and nationwide dealer network expansion.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="p-8">
                  <div className="bg-ev-orange text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-ev-dark mb-4">Safety & Reliability</h3>
                  <p className="text-gray-600">
                    Exceeding federal safety standards with comprehensive warranty coverage 
                    and nationwide service support for complete peace of mind.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Top States */}
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-ev-dark">Top States by Dealer Network</h2>
              <Link href="/states">
                <Button variant="outline">
                  View All States
                </Button>
              </Link>
            </div>

            {statesLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-4">
                      <div className="h-8 bg-gray-300 rounded mb-2"></div>
                      <div className="h-4 bg-gray-300 rounded"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {topStates.map((state, index) => (
                  <Link key={state.id} href={`/states/${state.slug}`}>
                    <Card className="hover:shadow-lg transition-shadow group cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="text-2xl group-hover:text-ev-blue transition-colors">
                            {state.emoji}
                          </div>
                          <Badge variant={index < 3 ? "default" : "secondary"} className={
                            index < 3 ? "bg-ev-green text-white" : ""
                          }>
                            #{index + 1}
                          </Badge>
                        </div>
                        <h3 className="font-semibold text-ev-dark group-hover:text-ev-blue transition-colors mb-1">
                          {state.name}
                        </h3>
                        <div className="flex items-center text-sm text-gray-500">
                          <Building2 className="w-4 h-4 mr-1" />
                          {state.dealerCount} Dealers
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Featured Vehicles */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-ev-dark mb-4">
                Premium Electric Vehicles Available Nationwide
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Discover our complete lineup of neighborhood electric vehicles, 
                available at authorized dealers across all 50 states.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredVehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>

            <div className="text-center mt-8">
              <Link href="/inventory">
                <Button size="lg" className="bg-ev-blue hover:bg-blue-700">
                  <Car className="w-4 h-4 mr-2" />
                  View Complete Inventory
                </Button>
              </Link>
            </div>
          </div>

          {/* Regional Coverage Map */}
          <div className="mb-16">
            <Card>
              <CardHeader>
                <CardTitle className="text-center flex items-center justify-center">
                  <MapPin className="mr-3" />
                  National Coverage Map
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="text-center">
                  <div className="bg-gradient-to-r from-ev-blue to-blue-600 text-white rounded-lg p-8 mb-6">
                    <h3 className="text-2xl font-bold mb-4">Coast-to-Coast Coverage</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="text-xl font-bold">West Coast</div>
                        <div className="text-sm opacity-90">CA, OR, WA, AK, HI</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold">Southwest</div>
                        <div className="text-sm opacity-90">AZ, NV, NM, TX, UT</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold">Midwest</div>
                        <div className="text-sm opacity-90">IL, IN, IA, MI, OH</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold">East Coast</div>
                        <div className="text-sm opacity-90">NY, FL, NC, VA, ME</div>
                      </div>
                    </div>
                  </div>
                  <Link href="/states">
                    <Button size="lg" className="bg-ev-green hover:bg-green-700">
                      <MapPin className="w-4 h-4 mr-2" />
                      Explore All States
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-ev-blue to-blue-600 rounded-xl p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Join America's Electric Revolution</h2>
            <p className="text-xl mb-8 text-gray-200 max-w-3xl mx-auto">
              Ready to experience the future of transportation? Find your local EVolution dealer 
              and discover why thousands of Americans have chosen electric mobility.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/dealerships">
                <Button size="lg" className="bg-ev-green hover:bg-green-700 text-lg px-8">
                  <Building2 className="w-5 h-5 mr-2" />
                  Find Your Dealer
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-ev-green text-lg px-8">
                  <Phone className="w-5 h-5 mr-2" />
                  Get Started Today
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
