import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLocation } from "wouter";
import { SEOHead } from "@/components/seo-head";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useAnalyticsEvents } from "@/hooks/use-analytics";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  Send,
  Building2,
  Car,
  Users
} from "lucide-react";

const contactFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  state: z.string().min(1, "Please select your state"),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const analytics = useAnalyticsEvents();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      state: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: `${data.firstName} ${data.lastName}`,
          email: data.email,
          phone: data.phone,
          message: data.message,
          subject: data.subject,
          state: data.state
        }),
      });

      if (response.ok) {
        // Track successful contact form submission
        analytics.trackContactForm('general_contact');
        analytics.trackConversion('contact_form_submitted');
        
        // Redirect to thank you page
        setLocation("/thank-you");
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to send email');
      }
    } catch (error) {
      console.error("Contact form error:", error);
      // You could add toast notification here
    } finally {
      setIsSubmitting(false);
    }
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact EVolution Electric Vehicles",
    "description": "Get in touch with EVolution for personal transportation vehicle sales, service, and support",
    "url": "/contact",
    "mainEntity": {
      "@type": "AutoDealer",
      "name": "EVolution Personal Transportation Vehicles",
      "url": "https://evolutionptv.com",
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+1-844-844-6638",
          "contactType": "sales",
          "areaServed": "US",
          "availableLanguage": "English",
          "hoursAvailable": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "08:00",
            "closes": "18:00"
          }
        },
        {
          "@type": "ContactPoint",
          "email": "sales@tigongolfcarts.com",
          "contactType": "sales"
        },
        {
          "@type": "ContactPoint",
          "contactType": "customer service",
          "availableLanguage": "English"
        }
      ],
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "United States"
      },
      "makesOffer": {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "category": "Personal Transportation Vehicle"
        }
      }
    },
    "potentialAction": {
      "@type": "CommunicateAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://evolutionmsv.com/contact",
        "inLanguage": "en"
      }
    }
  };

  return (
    <>
      <SEOHead
        title="Contact EVolution Medium Speed Vehicles | Sales, Service & Support"
        description="Contact EVolution for medium speed vehicle sales, service, and support. Get in touch with our team for quotes, dealer information, and customer service."
        keywords="contact EVolution, medium speed vehicle support, MSV customer service, dealer contact, electric car sales"
        structuredData={structuredData}
        canonical="https://evolutionmsv.com/contact"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <h1 className="text-3xl lg:text-4xl font-bold text-ev-dark mb-4">Contact EVolution Medium Speed Vehicles</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Ready to experience medium speed vehicle technology? Get in touch with our team for sales, service, and support. 
                We're here to help you find the perfect medium speed vehicle solution.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto container-mobile py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Send className="mr-3" />
                    Send Us a Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid-mobile-2 gap-4">
                        <FormField
                          control={form.control}
                          name="firstName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>First Name</FormLabel>
                              <FormControl>
                                <Input placeholder="Enter your first name" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="lastName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Last Name</FormLabel>
                              <FormControl>
                                <Input placeholder="Enter your last name" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid-mobile-2 gap-4">
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email Address</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="Enter your email" {...field} />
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
                              <FormLabel>Phone Number</FormLabel>
                              <FormControl>
                                <Input type="tel" placeholder="Enter your phone number" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid-mobile-2 gap-4">
                        <FormField
                          control={form.control}
                          name="state"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>State</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select your state" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="california">California</SelectItem>
                                  <SelectItem value="texas">Texas</SelectItem>
                                  <SelectItem value="florida">Florida</SelectItem>
                                  <SelectItem value="new-york">New York</SelectItem>
                                  <SelectItem value="illinois">Illinois</SelectItem>
                                  <SelectItem value="arizona">Arizona</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="subject"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Subject</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select a subject" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="sales">Sales Inquiry</SelectItem>
                                  <SelectItem value="service">Service & Support</SelectItem>
                                  <SelectItem value="dealer">Dealer Information</SelectItem>
                                  <SelectItem value="financing">Financing Options</SelectItem>
                                  <SelectItem value="warranty">Warranty Question</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Message</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Tell us how we can help you..."
                                rows={5}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button 
                        type="submit" 
                        size="lg" 
                        className="btn-full bg-white text-ev-blue hover:text-ev-orange border border-ev-blue"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        ) : (
                          <Send className="w-5 h-5 mr-2" />
                        )}
                        {isSubmitting ? "Sending..." : "Send Message"}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              {/* Contact Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Get in Touch</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-ev-blue" />
                    <div>
                      <div className="font-semibold">Phone</div>
                      <a href="tel:1-844-844-6638" className="text-gray-600 hover:text-ev-blue">
                        1-844-844-6638
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-ev-blue" />
                    <div>
                      <div className="font-semibold">Email</div>
                      <a href="mailto:info@evolutionmsv.com" className="text-gray-600 hover:text-ev-blue">
                        info@evolutionmsv.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-ev-orange mt-1" />
                    <div>
                      <div className="font-semibold">Service Area</div>
                      <div className="text-gray-600">
                        All 50 United States<br />
                        Nationwide Dealer Network
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-ev-blue mt-1" />
                    <div>
                      <div className="font-semibold">Business Hours</div>
                      <div className="text-gray-600">
                        Monday - Friday: 8AM - 6PM<br />
                        Saturday: 9AM - 4PM<br />
                        Sunday: Closed
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start text-ev-blue hover:text-ev-orange border-ev-blue"
                    onClick={() => window.location.href = "/dealerships"}
                  >
                    <Building2 className="w-4 h-4 mr-2" />
                    Find a Dealer Near You
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full justify-start text-ev-blue hover:text-ev-orange border-ev-blue"
                    onClick={() => window.location.href = "/inventory"}
                  >
                    <Car className="w-4 h-4 mr-2" />
                    Browse Vehicle Inventory
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full justify-start text-ev-blue hover:text-ev-orange border-ev-blue"
                    onClick={() => window.location.href = "tel:1-844-844-6638"}
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call Sales Team
                  </Button>
                </CardContent>
              </Card>

              {/* Support Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Customer Support</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-2 text-ev-blue" />
                      <span>Dedicated customer support team</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2 text-ev-blue" />
                      <span>24-hour response guarantee</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-ev-orange" />
                      <span>Nationwide service network</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
