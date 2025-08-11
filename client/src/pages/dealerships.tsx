import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "wouter";
import { type Dealership } from "@shared/schema";
import { SEOHead } from "@/components/seo-head";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Search, 
  Navigation,
  Building2
} from "lucide-react";

export default function Dealerships() {
  const [searchTerm, setSearchTerm] = useState("");

  const { data: dealerships, isLoading } = useQuery<Dealership[]>({
    queryKey: ["/api/dealerships"],
  });

  // Filter dealerships based on search
  const filteredDealerships = dealerships?.filter((dealership) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      dealership.name.toLowerCase().includes(searchLower) ||
      dealership.city.toLowerCase().includes(searchLower) ||
      dealership.state.toLowerCase().includes(searchLower)
    );
  }) || [];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "EVolution Dealership Locations",
    "description": "Find authorized EVolution electric vehicle dealers across the United States",
    "numberOfItems": filteredDealerships.length,
    "itemListElement": filteredDealerships.map((dealership, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "AutoDealer",
        "name": dealership.name,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": dealership.address,
          "addressLocality": dealership.city,
          "addressRegion": dealership.state,
          "postalCode": dealership.zipCode,
          "addressCountry": "US"
        },
        "telephone": dealership.phone,
        "email": dealership.email
      }
    }))
  };

  return (
    <>
      <SEOHead
        title="EVolution Neighborhood Electric Vehicle Dealerships | Find Authorized NEV Dealers"
        description="Find authorized EVolution neighborhood electric vehicle dealerships near you. Get contact information, addresses, and directions to NEV dealers across the United States."
        keywords="EVolution dealers, neighborhood electric vehicle dealerships, NEV dealers, authorized dealers, electric car dealers"
        structuredData={structuredData}
        canonical="https://evolutionnev.com/dealerships"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <h1 className="text-3xl lg:text-4xl font-bold text-ev-dark mb-4 flex items-center justify-center">
                <Building2 className="mr-3" />
                Authorized Neighborhood Electric Vehicle Dealerships
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Find authorized EVolution neighborhood electric vehicle dealers across the United States. 
                Get expert service, genuine parts, and professional support.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Search */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
            <div className="max-w-md mx-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search by dealer name, city, or state..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-ev-blue mb-2">
                  {filteredDealerships.length}
                </div>
                <div className="text-gray-600">Authorized Dealers</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-ev-green mb-2">50</div>
                <div className="text-gray-600">States Covered</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-ev-orange mb-2">24/7</div>
                <div className="text-gray-600">Support Available</div>
              </CardContent>
            </Card>
          </div>

          {/* Dealership Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader>
                    <div className="h-6 bg-gray-300 rounded"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="h-4 bg-gray-300 rounded"></div>
                      <div className="h-4 bg-gray-300 rounded"></div>
                      <div className="h-4 bg-gray-300 rounded"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredDealerships.length === 0 ? (
            <div className="text-center py-16">
              <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No dealerships found</h3>
              <p className="text-gray-500 mb-6">
                Try adjusting your search criteria or browse all dealerships.
              </p>
              <Button 
                onClick={() => setSearchTerm("")}
                className="bg-white text-ev-green hover:text-ev-orange border border-ev-green"
              >
                View All Dealerships
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDealerships.map((dealership) => (
                <Card key={dealership.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg text-ev-dark flex items-start justify-between">
                      <span>{dealership.name}</span>
                      <Badge variant="secondary" className="ml-2">
                        {dealership.state}
                      </Badge>
                    </CardTitle>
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
          )}

          {/* Join Network CTA */}
          <div className="mt-16 bg-ev-green rounded-lg p-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Join Our Dealership Network
            </h2>
            <p className="text-xl text-green-100 mb-6">
              Become an authorized EVolution dealer and bring neighborhood electric vehicles to your community
            </p>
            <Link href="/add-dealership">
              <Button size="lg" className="bg-white text-ev-green hover:bg-gray-100">
                <Building2 className="w-4 h-4 mr-2" />
                Add Your Dealership
              </Button>
            </Link>
          </div>

          {/* CTA Section */}
          <div className="mt-8 bg-gradient-to-r from-ev-blue to-blue-600 rounded-xl p-8 text-center text-white">
            <h2 className="text-2xl font-bold mb-4">Can't Find a Dealer Near You?</h2>
            <p className="text-lg mb-6 text-gray-200">
              We're expanding our dealer network nationwide. Contact us to learn about upcoming locations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-ev-orange hover:bg-orange-600">
                  <Phone className="w-4 h-4 mr-2" />
                  Contact Us
                </Button>
              </Link>
              <Link href="/states">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-ev-blue">
                  <MapPin className="w-4 h-4 mr-2" />
                  View by State
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
