import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "wouter";
import { type State } from "@shared/schema";
import { SEOHead } from "@/components/seo-head";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Search, 
  Users,
  Building2,
  Flag
} from "lucide-react";

export default function States() {
  const [searchTerm, setSearchTerm] = useState("");

  const { data: states, isLoading } = useQuery<State[]>({
    queryKey: ["/api/states"],
  });

  // Filter states based on search
  const filteredStates = states?.filter((state) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      state.name.toLowerCase().includes(searchLower) ||
      state.abbreviation.toLowerCase().includes(searchLower)
    );
  }) || [];

  // Sort states alphabetically
  const sortedStates = filteredStates.sort((a, b) => a.name.localeCompare(b.name));

  const totalDealers = states?.reduce((sum, state) => sum + state.dealerCount, 0) || 0;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "EVolution Electric Vehicle Dealers by State",
    "description": "Find EVolution electric vehicle dealers in all 50 US states",
    "numberOfItems": sortedStates.length,
    "itemListElement": sortedStates.map((state, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Place",
        "name": state.name,
        "url": `https://evolutionnev.com/states/${state.slug}`,
        "description": state.description
      }
    }))
  };

  return (
    <>
      <SEOHead
        title="EVolution Neighborhood Electric Vehicle Dealers by State | All 50 US States"
        description="Find authorized EVolution neighborhood electric vehicle dealers in all 50 US states. Browse our nationwide network of certified NEV dealerships and service centers."
        keywords="neighborhood electric vehicle dealers by state, NEV dealers USA, state electric car dealers, EVolution dealerships"
        structuredData={structuredData}
        canonical="https://evolutionnev.com/states"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <h1 className="text-3xl lg:text-4xl font-bold text-ev-dark mb-4 flex items-center justify-center">
                <Flag className="mr-3" />
                Neighborhood Electric Vehicle Dealers by State
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                EVolution neighborhood electric vehicles are available across all 50 states. Find authorized dealers 
                and service centers in your state for sales, service, and support.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Search and Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
            {/* Search */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    placeholder="Search states..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>

            {/* Stats */}
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-ev-blue mb-1">
                  {sortedStates.length}
                </div>
                <div className="text-sm text-gray-600">States Covered</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-ev-green mb-1">
                  {totalDealers}
                </div>
                <div className="text-sm text-gray-600">Total Dealers</div>
              </CardContent>
            </Card>
          </div>

          {/* States Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-4">
                    <div className="h-8 bg-gray-300 rounded mb-2"></div>
                    <div className="h-4 bg-gray-300 rounded mb-1"></div>
                    <div className="h-3 bg-gray-300 rounded"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : sortedStates.length === 0 ? (
            <div className="text-center py-16">
              <Flag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No states found</h3>
              <p className="text-gray-500 mb-6">
                Try adjusting your search criteria.
              </p>
              <Button 
                onClick={() => setSearchTerm("")}
                className="bg-white text-ev-green hover:bg-ev-orange hover:text-white border border-ev-green hover:border-ev-orange"
              >
                View All States
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {sortedStates.map((state) => (
                <Link key={state.id} href={`/states/${state.slug}`}>
                  <Card className="hover:shadow-lg transition-shadow group cursor-pointer h-full">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="text-2xl group-hover:text-ev-blue transition-colors">
                          {state.emoji}
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {state.abbreviation}
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-ev-dark group-hover:text-ev-blue transition-colors mb-2">
                        {state.name}
                      </h3>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center">
                          <Building2 className="w-4 h-4 mr-1" />
                          {state.dealerCount} Dealer{state.dealerCount !== 1 ? 's' : ''}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          {/* Regional Sections */}
          {!searchTerm && states && (
            <div className="mt-16 space-y-12">
              {/* Popular States */}
              <div>
                <h2 className="text-2xl font-bold text-ev-dark mb-6">Most Popular States</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {states
                    .sort((a, b) => b.dealerCount - a.dealerCount)
                    .slice(0, 6)
                    .map((state) => (
                      <Link key={state.id} href={`/states/${state.slug}`}>
                        <Card className="hover:shadow-lg transition-shadow group cursor-pointer">
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-4">
                              <div className="text-3xl">{state.emoji}</div>
                              <Badge className="bg-ev-green text-white">
                                Top {states.findIndex(s => s.id === state.id) + 1}
                              </Badge>
                            </div>
                            <h3 className="text-lg font-bold text-ev-dark group-hover:text-ev-blue transition-colors mb-2">
                              {state.name}
                            </h3>
                            <div className="flex items-center text-gray-600">
                              <Users className="w-4 h-4 mr-2" />
                              {state.dealerCount} Authorized Dealers
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* CTA Section */}
          <div className="mt-16 bg-gradient-to-r from-ev-blue to-blue-600 rounded-xl p-8 text-center text-white">
            <h2 className="text-2xl font-bold mb-4">Ready to Find Your Local Dealer?</h2>
            <p className="text-lg mb-6 text-gray-200">
              Contact our authorized dealers for expert service, genuine parts, and professional support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/dealerships">
                <Button size="lg" className="bg-ev-orange hover:bg-orange-600">
                  <Building2 className="w-4 h-4 mr-2" />
                  Find All Dealers
                </Button>
              </Link>
              <Link href="/usa">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-ev-blue">
                  <MapPin className="w-4 h-4 mr-2" />
                  National Coverage
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
