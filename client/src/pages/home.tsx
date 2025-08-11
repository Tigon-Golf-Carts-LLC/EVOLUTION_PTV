import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { type Vehicle, type State } from "@shared/schema";
import { SEOHead } from "@/components/seo-head";
import { VehicleCard } from "@/components/vehicle-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQ_DATA } from "@/lib/constants";
import { Leaf, DollarSign, Shield, MapPin, Car, Phone, Search } from "lucide-react";
import heroBackgroundImage from "@assets/40361f73-dee7-4fd5-a658-bac851e05611_1754925271643.png";

export default function Home() {
  const { data: featuredVehicles, isLoading: vehiclesLoading } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles/featured"],
  });

  const { data: states, isLoading: statesLoading } = useQuery<State[]>({
    queryKey: ["/api/states"],
  });

  const topStates = states?.slice(0, 6) || [];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    "name": "EVolution Neighborhood Electric Vehicles",
    "alternateName": "EVolution NEV",
    "url": "https://evolutionnev.com",
    "logo": "https://evolutionnev.com/attached_assets/EVOLUTIONNEV_1754933377350.png",
    "description": "Premier dealership network specializing in neighborhood electric vehicles (NEV) and low speed vehicles (LSV). Offering eco-friendly transportation solutions across all 50 US states.",
    "slogan": "Premium Neighborhood Electric Vehicles for Sustainable Communities",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "United States"
    },
    "areaServed": {
      "@type": "Country",
      "name": "United States"
    },
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "+1-844-844-6638",
        "contactType": "sales",
        "availableLanguage": "English"
      },
      {
        "@type": "ContactPoint",
        "email": "sales@tigongolfcarts.com",
        "contactType": "sales"
      }
    ],
    "sameAs": [
      "https://evolutionnev.com",
      "https://evolutionnev.com/dealerships",
      "https://evolutionnev.com/inventory"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "EVolution Electric Vehicle Models",
      "numberOfItems": 33,
      "itemListElement": featuredVehicles?.map(vehicle => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": vehicle.name,
          "description": vehicle.description,
          "category": "Neighborhood Electric Vehicle"
        },
        "price": vehicle.price,
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock"
      })) || []
    },
    "currenciesAccepted": "USD",
    "paymentAccepted": ["Cash", "Credit Card", "Check", "Financing"],
    "openingHours": "Mo-Fr 08:00-18:00, Sa 09:00-17:00",
    "priceRange": "$6,695 - $17,995",
    "foundingDate": "2020",
    "numberOfEmployees": "50-100",
    "naics": "441228"
  };

  return (
    <>
      <SEOHead
        title="EVolution Neighborhood Electric Vehicles | Premium Electric Cars & NEVs"
        description="Discover EVolution's premium line of neighborhood electric vehicles. Browse our inventory of eco-friendly electric cars perfect for urban commuting and residential areas across the USA."
        keywords="electric vehicles, neighborhood electric vehicles, NEV, electric cars, eco-friendly transportation, EVolution vehicles"
        structuredData={structuredData}
        canonical="https://evolutionnev.com"
      />

      {/* Hero Section */}
      <section className="relative bg-ev-dark text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div 
          style={{
            backgroundImage: `url(${heroBackgroundImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
          className="absolute inset-0"
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div className="mb-12 lg:mb-0">
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                EVolution <span className="text-ev-green">Neighborhood</span><br/>
                Electric Vehicles
              </h1>
              <p className="text-xl lg:text-2xl mb-8 text-gray-200 leading-relaxed">
                Discover premium neighborhood electric vehicles designed for sustainable urban living and eco-conscious communities across America.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-white text-ev-green hover:text-ev-orange text-lg px-8 py-4 border-2 border-white"
                  onClick={() => window.location.href = 'tel:1-844-844-6638'}
                >
                  <Phone className="mr-2" />
                  Call Now
                </Button>
                <Link href="/inventory">
                  <Button size="lg" variant="outline" className="border-2 border-white text-ev-green hover:text-ev-orange text-lg px-8 py-4">
                    <Car className="mr-2" />
                    Browse Inventory
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="py-16 bg-ev-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-ev-dark mb-4">Featured Neighborhood Electric Vehicles</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our premium collection of EVolution neighborhood electric vehicles, perfect for eco-friendly urban transportation and community mobility.
            </p>
          </div>

          {vehiclesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden animate-pulse">
                  <div className="aspect-square bg-gray-300"></div>
                  <div className="p-6">
                    <div className="h-6 bg-gray-300 rounded mb-2"></div>
                    <div className="h-4 bg-gray-300 rounded mb-4"></div>
                    <div className="h-8 bg-gray-300 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredVehicles?.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/inventory">
              <Button size="lg" className="bg-white text-ev-green hover:text-ev-orange border border-ev-green px-8 py-4">
                <Car className="mr-2" />
                View All Inventory
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-ev-dark mb-4">Why Choose EVolution Neighborhood Electric Vehicles?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Leading the neighborhood electric vehicle revolution with innovative design, sustainable technology, and nationwide support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-ev-blue text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-ev-dark mb-2">Eco-Friendly</h3>
              <p className="text-gray-600">Zero emissions technology for a cleaner environment and sustainable future.</p>
            </div>

            <div className="text-center">
              <div className="bg-ev-green text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-ev-dark mb-2">Cost Effective</h3>
              <p className="text-gray-600">Save thousands on fuel costs with efficient electric powertrains and low maintenance.</p>
            </div>

            <div className="text-center">
              <div className="bg-ev-orange text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-ev-dark mb-2">Safety First</h3>
              <p className="text-gray-600">Advanced safety features and robust construction for peace of mind on every journey.</p>
            </div>

            <div className="text-center">
              <div className="bg-ev-blue text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-ev-dark mb-2">Nationwide Support</h3>
              <p className="text-gray-600">Comprehensive dealer network and service support across all 50 states.</p>
            </div>
          </div>
        </div>
      </section>

      {/* State Locations */}
      <section className="py-16 bg-ev-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-ev-dark mb-4">Nationwide Neighborhood Electric Vehicle Network</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              EVolution neighborhood electric vehicles are available across all 50 states with authorized dealers and service centers.
            </p>
          </div>

          {statesLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white p-4 rounded-lg shadow animate-pulse">
                  <div className="h-8 bg-gray-300 rounded mb-2"></div>
                  <div className="h-4 bg-gray-300 rounded mb-1"></div>
                  <div className="h-3 bg-gray-300 rounded"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {topStates.map((state) => (
                <Link key={state.id} href={`/states/${state.slug}`}>
                  <Card className="hover:shadow-lg transition-shadow group cursor-pointer">
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl mb-2 group-hover:text-ev-blue transition-colors">
                        {state.emoji}
                      </div>
                      <h3 className="font-semibold text-ev-dark group-hover:text-ev-blue transition-colors">
                        {state.name}
                      </h3>
                      <p className="text-sm text-gray-500">{state.dealerCount} Dealers</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-8">
            <Link href="/states">
              <Button size="lg" className="bg-ev-blue text-white hover:bg-blue-700 px-8 py-4">
                <MapPin className="mr-2" />
                View All States
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-ev-dark mb-4">Neighborhood Electric Vehicle FAQ</h2>
            <p className="text-xl text-gray-600">
              Get answers to common questions about EVolution neighborhood electric vehicles and our services.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {FAQ_DATA.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-ev-dark text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Ready to Go Electric?</h2>
          <p className="text-xl mb-8 text-gray-300">
            Join thousands of satisfied customers who have made the switch to sustainable neighborhood electric vehicle transportation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-ev-orange hover:bg-orange-600 text-white px-8 py-4">
                <Phone className="mr-2" />
                Get Quote
              </Button>
            </Link>
            <Link href="/inventory">
              <Button size="lg" className="bg-ev-green hover:bg-green-600 text-white px-8 py-4">
                <Search className="mr-2" />
                Browse Inventory
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
