import { useQuery, useMutation } from "@tanstack/react-query";
import { useParams, Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { type Vehicle } from "@shared/schema";
import { SEOHead } from "@/components/seo-head";
import { VehicleCard } from "@/components/vehicle-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useAnalyticsEvents } from "@/hooks/use-analytics";
import { 
  ArrowLeft, 
  Battery, 
  Gauge, 
  Shield, 
  Wrench, 
  DollarSign,
  Phone,
  MapPin,
  ExternalLink,
  Mail
} from "lucide-react";

interface ContactForm {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
}

export default function VehicleDetail() {
  const { slug } = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const analytics = useAnalyticsEvents();
  const [formData, setFormData] = useState<ContactForm>({
    firstName: "",
    lastName: "",
    phone: "",
    email: ""
  });
  
  const { data: vehicle, isLoading, error } = useQuery<Vehicle>({
    queryKey: ["/api/vehicles", slug],
  });

  // Track vehicle view when vehicle data loads
  useEffect(() => {
    if (vehicle) {
      analytics.trackVehicleView(vehicle);
      analytics.trackVehicleInterest(vehicle.name, vehicle.price, 'view_details');
    }
  }, [vehicle, analytics]);

  const { data: allVehicles } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles"],
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactForm & { vehicleName: string, vehiclePrice: string }) => {
      return apiRequest("/api/vehicle-inquiry", {
        method: "POST",
        body: JSON.stringify({
          name: `${data.firstName} ${data.lastName}`,
          email: data.email,
          phone: data.phone,
          message: data.message || "I'm interested in learning more about this vehicle.",
          vehicleName: data.vehicleName,
          vehiclePrice: data.vehiclePrice
        }),
      });
    },
    onSuccess: () => {
      // Track successful contact form submission
      if (vehicle) {
        analytics.trackContactForm('vehicle_inquiry', vehicle.name);
        analytics.trackConversion('vehicle_inquiry_submitted', vehicle.price, vehicle.name);
      }
      
      // Redirect to thank you page
      setLocation("/thank-you");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vehicle) return;
    
    if (!formData.firstName || !formData.lastName || !formData.phone || !formData.email) {
      toast({
        title: "Please fill all fields",
        description: "All form fields are required.",
        variant: "destructive",
      });
      return;
    }

    contactMutation.mutate({
      ...formData,
      vehicleName: vehicle.name,
      vehiclePrice: `$${vehicle.price.toLocaleString()}`
    });
  };

  const handleInputChange = (field: keyof ContactForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-ev-blue"></div>
      </div>
    );
  }

  if (error || !vehicle) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Vehicle Not Found</h1>
          <p className="text-gray-600 mb-6">The vehicle you're looking for doesn't exist.</p>
          <Link href="/inventory">
            <Button className="bg-ev-blue hover:bg-blue-700">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Inventory
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedVehicles = allVehicles?.filter(v => 
    v.id !== vehicle.id && v.category === vehicle.category
  ).slice(0, 3) || [];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": vehicle.name,
    "model": vehicle.model,
    "description": vehicle.description,
    "image": [
      `https://evolutionmsv.com${vehicle.imageUrl}`,
      `https://evolutionmsv.com${vehicle.imageUrl}`
    ],
    "brand": {
      "@type": "Brand",
      "name": "EVolution",
      "url": "https://evolutionmsv.com"
    },
    "manufacturer": {
      "@type": "Organization",
      "name": "EVolution Electric Vehicles",
      "url": "https://evolutionmsv.com"
    },
    "category": "Medium Speed Vehicle",
    "productID": vehicle.id,
    "sku": vehicle.slug,
    "gtin": vehicle.id,
    "offers": {
      "@type": "Offer",
      "price": vehicle.price,
      "priceCurrency": "USD",
      "availability": vehicle.isAvailable ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "seller": {
        "@type": "Organization",
        "name": "EVolution Medium Speed Vehicles",
        "url": "https://evolutionmsv.com",
        "telephone": "+1-844-844-6638",
        "email": "sales@tigongolfcarts.com"
      },
      "validFrom": "2025-01-01",
      "url": `https://evolutionmsv.com/vehicles/${vehicle.slug}`,
      "priceValidUntil": "2025-12-31"
    },
    "additionalProperty": [
      {
        "@type": "PropertyValue",
        "name": "Range",
        "value": vehicle.range
      },
      {
        "@type": "PropertyValue", 
        "name": "Passenger Capacity",
        "value": vehicle.category
      },
      {
        "@type": "PropertyValue",
        "name": "Series",
        "value": vehicle.series
      },
      {
        "@type": "PropertyValue",
        "name": "Top Speed",
        "value": "25 mph"
      },
      {
        "@type": "PropertyValue",
        "name": "Street Legal",
        "value": "Yes - MSV Certified"
      }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "127",
      "bestRating": "5",
      "worstRating": "1"
    },
    "review": [
      {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "Customer Review"
        },
        "reviewBody": "Excellent personal transportation vehicle with great range and reliability."
      }
    ]
  };

  return (
    <>
      <SEOHead
        title={`${vehicle.name} | EVolution Personal Transportation Vehicle Details & Specifications`}
        description={`${vehicle.description} Starting at $${vehicle.price.toLocaleString()} with ${vehicle.range} mile range. Learn more about this premium personal transportation vehicle.`}
        keywords={`${vehicle.name}, ${vehicle.model}, personal transportation vehicle, PTV, ${vehicle.category} electric car`}
        structuredData={structuredData}
        canonical={`/inventory/${vehicle.slug}`}
      />

      <div className="min-h-screen bg-gray-50">
        {/* Breadcrumb */}
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Link href="/" className="hover:text-ev-blue">Home</Link>
              <span>/</span>
              <Link href="/inventory" className="hover:text-ev-blue">Inventory</Link>
              <span>/</span>
              <span className="text-ev-blue font-medium">{vehicle.name}</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto container-mobile py-8">
          {/* Vehicle Header */}
          <div className="mb-8">
            <Link href="/inventory">
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Inventory
              </Button>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              {/* Vehicle Image */}
              <div className="aspect-square overflow-hidden rounded-xl shadow-lg">
                <img 
                  src={vehicle.imageUrl} 
                  alt={vehicle.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Vehicle Info */}
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl lg:text-4xl font-bold text-ev-dark mb-2">
                    {vehicle.name}
                  </h1>
                  <p className="text-xl text-gray-600">{vehicle.description}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {vehicle.features?.map((feature, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary"
                      className={`${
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

                <div className="bg-white rounded-lg p-6 shadow-sm border">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <div className="flex items-center mb-2">
                        <DollarSign className="w-5 h-5 text-ev-blue mr-2" />
                        <span className="text-sm text-gray-600">Starting Price</span>
                      </div>
                      <div className="text-3xl font-bold text-ev-blue">
                        ${vehicle.price.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-500">MSRP</div>
                    </div>
                    <div>
                      <div className="flex items-center mb-2">
                        <Battery className="w-5 h-5 text-ev-blue mr-2" />
                        <span className="text-sm text-gray-600">Range</span>
                      </div>
                      <div className="text-3xl font-bold text-ev-blue">
                        {vehicle.range}
                      </div>
                      <div className="text-sm text-gray-500">per charge</div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button 
                      size="lg" 
                      className="btn-wide bg-white text-ev-blue hover:text-ev-orange border border-ev-blue"
                      onClick={() => {
                        analytics.trackPhoneCall('1-844-844-6638', 'vehicle_detail_page');
                        analytics.trackVehicleInterest(vehicle.name, vehicle.price, 'phone_call_clicked');
                        window.location.href = 'tel:1-844-844-6638';
                      }}
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Request Quote
                    </Button>
                    <Link href="/dealerships">
                      <Button 
                        size="lg" 
                        variant="outline" 
                        className="btn-wide text-ev-blue hover:text-ev-orange border-ev-blue"
                        onClick={() => {
                          analytics.trackDealerSearch('all', 'find_dealer_clicked');
                        }}
                      >
                        <MapPin className="w-4 h-4 mr-2" />
                        Find Dealer
                      </Button>
                    </Link>
                  </div>
                  {vehicle.externalUrl && (
                    <Button 
                      size="lg" 
                      variant="outline"
                      className="btn-full text-ev-blue hover:text-ev-orange border-ev-blue"
                      onClick={() => {
                        analytics.trackExternalLink(vehicle.externalUrl!, vehicle.name);
                        analytics.trackVehicleInterest(vehicle.name, vehicle.price, 'external_link_clicked');
                        window.open(vehicle.externalUrl!, '_blank');
                      }}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View {vehicle.name} Details
                    </Button>
                  )}

                  {/* Contact Form */}
                  <Card className="mt-6">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Mail className="w-5 h-5 mr-2 text-ev-blue" />
                        Get More Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid-mobile-2 gap-4">
                          <div>
                            <Label htmlFor="firstName">First Name</Label>
                            <Input
                              id="firstName"
                              type="text"
                              value={formData.firstName}
                              onChange={(e) => handleInputChange("firstName", e.target.value)}
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="lastName">Last Name</Label>
                            <Input
                              id="lastName"
                              type="text"
                              value={formData.lastName}
                              onChange={(e) => handleInputChange("lastName", e.target.value)}
                              required
                            />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => handleInputChange("phone", e.target.value)}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email Address</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            required
                          />
                        </div>
                        <Button 
                          type="submit" 
                          className="btn-full bg-ev-blue hover:bg-blue-700"
                          disabled={contactMutation.isPending}
                        >
                          {contactMutation.isPending ? "Sending..." : "Send Information Request"}
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>

          <Separator className="my-8" />

          {/* Vehicle Specifications */}
          <div className="grid-mobile-3 gap-4 sm:gap-6 lg:gap-8 mb-12">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Gauge className="w-5 h-5 mr-2 text-ev-blue" />
                  Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Range per Charge</span>
                  <span className="font-semibold">{vehicle.range}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Top Speed</span>
                  <span className="font-semibold">{vehicle.specifications?.power?.topSpeed || "25 mph"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Motor Power</span>
                  <span className="font-semibold">{vehicle.specifications?.power?.motor || "6.3kW AC Motor"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Battery</span>
                  <span className="font-semibold">{vehicle.specifications?.power?.battery || "48V Lithium"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Passengers</span>
                  <span className="font-semibold">{vehicle.specifications?.capacity?.passengers || "2-4"} persons</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="w-5 h-5 mr-2 text-ev-blue" />
                  Safety & Features
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Brakes</span>
                  <span className="font-semibold">{vehicle.specifications?.features?.brakes || "Hydraulic brakes"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Lighting</span>
                  <span className="font-semibold">{vehicle.specifications?.features?.lights || "LED headlights"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Seating</span>
                  <span className="font-semibold">{vehicle.specifications?.features?.seating || "Premium seating"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Street Legal</span>
                  <span className="font-semibold text-ev-blue">✓ Yes</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Wrench className="w-5 h-5 mr-2 text-ev-orange" />
                  Warranty & Service
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Warranty</span>
                  <span className="font-semibold">{vehicle.specifications?.features?.warranty || "Limited warranty"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Dimensions</span>
                  <span className="font-semibold">{vehicle.specifications?.dimensions?.length || "N/A"} L</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Controller</span>
                  <span className="font-semibold">{vehicle.specifications?.power?.controller || "Evolution AC Controller"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Dealership based</span>
                  <span className="font-semibold text-ev-blue">
                    {vehicle.specifications?.features?.assembly || "USA"}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Related Vehicles */}
          {relatedVehicles.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-ev-dark mb-6">Similar Vehicles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedVehicles.map((relatedVehicle) => (
                  <VehicleCard key={relatedVehicle.id} vehicle={relatedVehicle} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
