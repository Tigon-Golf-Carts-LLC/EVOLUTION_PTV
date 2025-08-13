import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAnalyticsEvents } from "@/hooks/use-analytics";
import { SEOHead } from "@/components/seo-head";
import { ArrowLeft, MapPin, Store } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

// US States list
const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware",
  "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky",
  "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi",
  "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico",
  "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania",
  "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont",
  "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming"
];

const addDealershipSchema = z.object({
  name: z.string().min(1, "Dealership name is required"),
  address: z.string().min(1, "Address is required"),
  email: z.string().email("Valid email address is required"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  zipCode: z.string().min(5, "ZIP code is required"),
  membershipId: z.string().optional()
});

type AddDealershipForm = z.infer<typeof addDealershipSchema>;

export default function AddDealership() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const analytics = useAnalyticsEvents();

  const form = useForm<AddDealershipForm>({
    resolver: zodResolver(addDealershipSchema),
    defaultValues: {
      name: "",
      address: "",
      email: "",
      phone: "",
      city: "",
      state: "",
      zipCode: "",
      membershipId: ""
    }
  });

  const addDealershipMutation = useMutation({
    mutationFn: async (data: AddDealershipForm) => {
      return apiRequest('/api/dealerships', {
        method: 'POST',
        body: JSON.stringify({
          name: data.name,
          address: data.address,
          city: data.city,
          state: data.state,
          zipCode: data.zipCode,
          phone: data.phone,
          email: data.email,
          membershipId: data.membershipId || null
        })
      });
    },
    onSuccess: () => {
      // Track successful dealership application
      analytics.trackConversion('dealership_application_submitted');
      
      queryClient.invalidateQueries({ queryKey: ['/api/dealerships'] });
      queryClient.invalidateQueries({ queryKey: ['/api/states'] });
      toast({
        title: "Success!",
        description: "Dealership added successfully!",
      });
      setLocation('/dealerships');
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to add dealership. Please try again.",
        variant: "destructive"
      });
    }
  });

  const onSubmit = (data: AddDealershipForm) => {
    addDealershipMutation.mutate(data);
  };

  return (
    <>
      <SEOHead 
        title="Add Your Dealership - EVolution Medium Speed Vehicles"
        description="Join the EVolution dealership network. Submit your dealership information to become an authorized EVolution Medium Speed Vehicle dealer."
        canonicalUrl="/add-dealership"
      />
      
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <Button
              variant="ghost"
              onClick={() => setLocation('/dealerships')}
              className="mb-4 text-ev-blue hover:text-ev-orange"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dealerships
            </Button>
            
            <div className="text-center">
              <div className="flex items-center justify-center mb-4">
                <Store className="w-12 h-12 text-ev-blue" />
              </div>
              <h1 className="text-4xl font-bold text-ev-dark mb-4">
                Join Our Dealership Network
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Become an authorized EVolution dealer and bring neighborhood electric vehicles 
                to your community. Fill out the form below to get started.
              </p>
            </div>
          </div>

          {/* Form Card */}
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center text-2xl">
                <MapPin className="w-6 h-6 mr-2 text-ev-blue" />
                Dealership Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Dealership Name */}
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Dealership Name *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Enter your dealership name"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Address */}
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Street Address *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Enter your street address"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* City, State, and ZIP Code */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>City *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter city"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="state"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>State *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select state" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {US_STATES.map((state) => (
                                <SelectItem key={state} value={state}>
                                  {state}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="zipCode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>ZIP Code *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="12345"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Email and Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address *</FormLabel>
                          <FormControl>
                            <Input 
                              type="email"
                              placeholder="Enter email address"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number *</FormLabel>
                          <FormControl>
                            <Input 
                              type="tel"
                              placeholder="(555) 123-4567"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Member ID */}
                  <FormField
                    control={form.control}
                    name="membershipId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>EVolution Dealership Member ID</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Enter your member ID (optional)"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Submit Button */}
                  <div className="pt-6">
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="btn-full bg-ev-blue hover:bg-ev-orange text-white"
                      disabled={addDealershipMutation.isPending}
                    >
                      {addDealershipMutation.isPending ? "Adding Dealership..." : "Add Dealership"}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Info Section */}
          <div className="mt-12 text-center">
            <div className="bg-white rounded-lg p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-ev-dark mb-4">
                Benefits of Joining EVolution
              </h2>
              <div className="grid-mobile-3 gap-4 sm:gap-6 mt-6">
                <div>
                  <h3 className="font-semibold text-ev-blue mb-2">Quality Products</h3>
                  <p className="text-gray-600">Premium neighborhood electric vehicles with advanced technology</p>
                </div>
                <div>
                  <h3 className="font-semibold text-ev-blue mb-2">Marketing Support</h3>
                  <p className="text-gray-600">Comprehensive marketing materials and online presence</p>
                </div>
                <div>
                  <h3 className="font-semibold text-ev-blue mb-2">Training & Support</h3>
                  <p className="text-gray-600">Ongoing training and technical support for your team</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}