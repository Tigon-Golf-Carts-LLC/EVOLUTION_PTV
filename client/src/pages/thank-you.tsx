import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SEOHead } from "@/components/seo-head";
import { CheckCircle, Mail, Phone, Home, Car } from "lucide-react";

export default function ThankYou() {
  return (
    <>
      <SEOHead
        title="Thank You - EVolution Personal Transportation Vehicles"
        description="Thank you for your interest in EVolution Personal Transportation Vehicles. We'll be in touch soon with more information about our electric vehicles."
        keywords="thank you, EVolution PTV, electric vehicles, personal transportation vehicles, contact confirmation"
      />
      
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            {/* Success Icon */}
            <div className="mb-8">
              <CheckCircle className="w-20 h-20 text-ev-blue mx-auto mb-4" />
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Thank You!</h1>
              <p className="text-xl text-gray-600">
                We've received your message and appreciate your interest in EVolution Personal Transportation Vehicles.
              </p>
            </div>

            {/* Main Content Card */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center justify-center">
                  <Mail className="w-5 h-5 mr-2 text-ev-blue" />
                  What Happens Next?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-left">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-ev-blue text-white flex items-center justify-center text-sm font-bold mt-1">1</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Review Your Request</h3>
                    <p className="text-gray-600">Our sales team will review your information and vehicle interest.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-ev-blue text-white flex items-center justify-center text-sm font-bold mt-1">2</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Personal Contact</h3>
                    <p className="text-gray-600">A knowledgeable representative will contact you within 24 hours.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-ev-blue text-white flex items-center justify-center text-sm font-bold mt-1">3</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Detailed Information</h3>
                    <p className="text-gray-600">Get comprehensive details about pricing, features, financing, and availability.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="bg-white rounded-lg p-6 mb-8 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Need Immediate Assistance?</h2>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  className="bg-ev-blue hover:bg-blue-700"
                  onClick={() => window.location.href = 'tel:1-844-844-6638'}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call 1-844-844-6638
                </Button>
                <Link href="/contact">
                  <Button variant="outline" className="text-ev-blue border-ev-blue hover:bg-ev-blue hover:text-white">
                    <Mail className="w-4 h-4 mr-2" />
                    Contact Form
                  </Button>
                </Link>
              </div>
            </div>

            {/* Navigation Options */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link href="/">
                <Button variant="outline" className="w-full h-16 flex flex-col items-center justify-center space-y-1">
                  <Home className="w-5 h-5" />
                  <span>Home</span>
                </Button>
              </Link>
              
              <Link href="/inventory">
                <Button variant="outline" className="w-full h-16 flex flex-col items-center justify-center space-y-1">
                  <Car className="w-5 h-5" />
                  <span>View Vehicles</span>
                </Button>
              </Link>
              
              <Link href="/dealerships">
                <Button variant="outline" className="w-full h-16 flex flex-col items-center justify-center space-y-1">
                  <Phone className="w-5 h-5" />
                  <span>Find Dealers</span>
                </Button>
              </Link>
            </div>

            {/* Footer Message */}
            <div className="mt-12 text-center">
              <p className="text-gray-500">
                Thank you for choosing EVolution Neighborhood Electric Vehicles.<br />
                We look forward to helping you find the perfect electric vehicle solution.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}