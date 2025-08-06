import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { type Vehicle } from "@shared/schema";
import { SEOHead } from "@/components/seo-head";
import { VehicleCard } from "@/components/vehicle-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Car } from "lucide-react";

export default function Inventory() {
  const [location] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [priceFilter, setPriceFilter] = useState<string>("all");

  // Get category from URL params
  const urlParams = new URLSearchParams(location.split('?')[1] || '');
  const urlCategory = urlParams.get('category');

  const { data: vehicles, isLoading } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles"],
  });

  // Filter vehicles based on search and filters
  const filteredVehicles = vehicles?.filter((vehicle) => {
    const matchesSearch = vehicle.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Special handling for XT4 and XT6 models - they appear in both passenger and 4X4 AWD categories
    const selectedCategory = urlCategory || categoryFilter;
    let matchesCategory = selectedCategory === "all";
    
    if (!matchesCategory) {
      if (selectedCategory === "4x4-awd") {
        matchesCategory = vehicle.category === "4x4-awd";
      } else if (selectedCategory === "4-seater" && vehicle.model.includes("XT4")) {
        matchesCategory = true; // XT4 appears in both 4-seater and 4x4-awd
      } else if (selectedCategory === "6-seater" && vehicle.model.includes("XT6")) {
        matchesCategory = true; // XT6 appears in both 6-seater and 4x4-awd
      } else {
        matchesCategory = vehicle.category === selectedCategory;
      }
    }
    
    const matchesPrice = priceFilter === "all" || 
                        (priceFilter === "under-10k" && vehicle.price < 10000) ||
                        (priceFilter === "10k-15k" && vehicle.price >= 10000 && vehicle.price < 15000) ||
                        (priceFilter === "over-15k" && vehicle.price >= 15000);

    return matchesSearch && matchesCategory && matchesPrice;
  }) || [];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "EVolution Electric Vehicle Inventory",
    "description": "Complete inventory of EVolution neighborhood electric vehicles",
    "numberOfItems": filteredVehicles.length,
    "itemListElement": filteredVehicles.map((vehicle, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Car",
        "name": vehicle.name,
        "description": vehicle.description,
        "offers": {
          "@type": "Offer",
          "price": vehicle.price,
          "priceCurrency": "USD"
        }
      }
    }))
  };

  return (
    <>
      <SEOHead
        title="Electric Vehicle Inventory | EVolution NEV - Browse All Models"
        description="Browse our complete inventory of neighborhood electric vehicles. Find the perfect eco-friendly electric car for your needs with detailed specifications and pricing."
        keywords="electric vehicle inventory, NEV models, electric car catalog, neighborhood electric vehicles for sale"
        structuredData={structuredData}
        canonical="https://evolutionnev.com/inventory"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-ev-dark flex items-center">
                  <Car className="mr-3" />
                  Vehicle Inventory
                </h1>
                <p className="text-gray-600 mt-2">
                  Discover our complete collection of premium electric vehicles
                </p>
              </div>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                {filteredVehicles.length} Vehicle{filteredVehicles.length !== 1 ? 's' : ''} Available
              </Badge>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Filters */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    placeholder="Search vehicles by name or description..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Select value={urlCategory || categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="2-seater">2 Seater</SelectItem>
                    <SelectItem value="4-seater">4 Seater</SelectItem>
                    <SelectItem value="6-seater">6 Seater</SelectItem>
                    <SelectItem value="8-seater">8 Seater</SelectItem>
                    <SelectItem value="4x4-awd">4X4 AWD</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={priceFilter} onValueChange={setPriceFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Price Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Prices</SelectItem>
                    <SelectItem value="under-10k">Under $10,000</SelectItem>
                    <SelectItem value="10k-15k">$10,000 - $15,000</SelectItem>
                    <SelectItem value="over-15k">Over $15,000</SelectItem>
                  </SelectContent>
                </Select>

                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSearchTerm("");
                    setCategoryFilter("all");
                    setPriceFilter("all");
                  }}
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Clear Filters
                </Button>
              </div>
            </div>
          </div>

          {/* Vehicle Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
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
          ) : filteredVehicles.length === 0 ? (
            <div className="text-center py-16">
              <Car className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No vehicles found</h3>
              <p className="text-gray-500 mb-6">
                Try adjusting your search criteria or browse all available vehicles.
              </p>
              <Button 
                onClick={() => {
                  setSearchTerm("");
                  setCategoryFilter("all");
                  setPriceFilter("all");
                }}
                className="bg-ev-blue hover:bg-blue-700"
              >
                View All Vehicles
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredVehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
