import { SEOHead } from "@/components/seo-head";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FileText, Scale, AlertTriangle, Mail, Shield } from "lucide-react";

export default function TermsOfService() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Terms of Service - EVolution Electric Vehicles",
    "description": "EVolution's terms of service outline the legal agreement for using our website and services",
    "dateModified": "2024-01-01",
    "publisher": {
      "@type": "Organization",
      "name": "EVolution Neighborhood Electric Vehicles"
    }
  };

  return (
    <>
      <SEOHead
        title="Terms of Service | EVolution Electric Vehicles"
        description="Read EVolution's terms of service governing the use of our website, products, and services. Learn about user agreements, warranties, and legal obligations."
        keywords="terms of service, user agreement, legal terms, EVolution terms, website terms"
        structuredData={structuredData}
        canonical="https://evolutionmsv.com/terms-of-service"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <h1 className="text-3xl lg:text-4xl font-bold text-ev-dark mb-4 flex items-center justify-center">
                <Scale className="mr-3" />
                Terms of Service
              </h1>
              <p className="text-lg text-gray-600">
                Last updated: January 1, 2024
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Important Disclaimer */}
          <Card className="mb-8 border-2 border-amber-300 bg-amber-50">
            <CardHeader>
              <CardTitle className="flex items-center text-amber-800">
                <AlertTriangle className="mr-3" />
                Important Disclaimer - Website Ownership
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-amber-100 border border-amber-300 rounded-lg p-4 mb-4">
                <p className="text-amber-900 font-semibold leading-relaxed">
                  <strong>DISCLAIMER:</strong> This website is NOT affiliated with EVOLUTION ELECTRIC VEHICLES, 
                  the manufacturer. This site is owned and operated by an EVolution Golf Cart Dealership for 
                  dealership listings so the public can find their local EVolution Dealership.
                </p>
              </div>
              <p className="text-amber-800 leading-relaxed">
                This website serves as an independent dealership directory to help customers locate authorized 
                EVolution vehicle dealers in their area. All vehicle sales, service, and warranty matters are 
                handled directly by individual authorized dealers, not by the manufacturer.
              </p>
            </CardContent>
          </Card>

          {/* Introduction */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="mr-3" />
                Agreement to Terms
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed">
                These Terms of Service ("Terms") constitute a legal agreement between you and this EVolution 
                dealership directory website ("we," "us," or "our") governing your use of our website and 
                services. By accessing or using our services, you agree to be bound by these Terms. If you do not 
                agree to these Terms, please do not use our services.
              </p>
            </CardContent>
          </Card>

          {/* Definitions */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Definitions</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-gray-600">
                <li><strong>"Service"</strong> refers to this dealership directory website, mobile applications, and all related services.</li>
                <li><strong>"User"</strong> refers to any individual who accesses or uses our Service.</li>
                <li><strong>"Dealer"</strong> refers to authorized EVolution vehicle dealers and service centers listed on this site.</li>
                <li><strong>"Vehicle"</strong> refers to electric vehicles manufactured by EVolution and sold through authorized dealers.</li>
                <li><strong>"Content"</strong> refers to text, images, videos, and other materials available through our Service.</li>
                <li><strong>"Manufacturer"</strong> refers to EVOLUTION ELECTRIC VEHICLES, which is a separate entity from this website.</li>
              </ul>
            </CardContent>
          </Card>

          {/* Use of Service */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Permitted Use</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-ev-dark mb-3">You May</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>Browse vehicle inventory and specifications</li>
                  <li>Request quotes and dealer information</li>
                  <li>Schedule service appointments</li>
                  <li>Access customer support resources</li>
                  <li>Submit warranty claims and service requests</li>
                  <li>Share our content for personal, non-commercial purposes</li>
                </ul>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-semibold text-ev-dark mb-3">You May Not</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>Use our Service for illegal or unauthorized purposes</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                  <li>Transmit viruses, malware, or harmful code</li>
                  <li>Impersonate EVolution or our authorized dealers</li>
                  <li>Scrape or harvest data from our Service</li>
                  <li>Interfere with the proper functioning of our Service</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Vehicle Sales and Warranties */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Vehicle Sales and Warranties</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-ev-dark mb-3">Vehicle Sales</h3>
                <p className="text-gray-600 leading-relaxed">
                  All vehicle sales are conducted through authorized EVolution dealers. Pricing, availability, 
                  and specifications are subject to change without notice. Final purchase terms are determined 
                  by the selling dealer and may vary by location.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-ev-dark mb-3">Limited Warranty</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>3-year/36,000-mile comprehensive vehicle warranty</li>
                  <li>5-year/50,000-mile battery and drivetrain warranty</li>
                  <li>Warranty coverage varies by component and usage</li>
                  <li>Warranty service available at authorized dealers</li>
                  <li>Certain exclusions and limitations apply</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-ev-dark mb-3">Disclaimer of Warranties</h3>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-gray-700 text-sm leading-relaxed">
                    <strong>EXCEPT AS EXPRESSLY SET FORTH ABOVE, OUR SERVICE AND VEHICLES ARE PROVIDED "AS IS" 
                    WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF 
                    MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.</strong>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Limitation of Liability */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="mr-3" />
                Limitation of Liability
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                <p className="text-gray-700 text-sm leading-relaxed">
                  <strong>TO THE MAXIMUM EXTENT PERMITTED BY LAW, EVOLUTION SHALL NOT BE LIABLE FOR ANY 
                  INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOST PROFITS, 
                  DATA LOSS, OR BUSINESS INTERRUPTION.</strong>
                </p>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Our total liability for any claims arising from or relating to our Service or vehicles shall not 
                exceed the amount you paid for the specific product or service that gave rise to the claim.
              </p>
            </CardContent>
          </Card>

          {/* Intellectual Property */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Intellectual Property</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600 leading-relaxed">
                All content, trademarks, service marks, trade names, logos, and intellectual property on our Service 
                are owned by or licensed to EVolution. You may not use our intellectual property without express 
                written permission.
              </p>
              <div className="bg-ev-light p-4 rounded-lg">
                <h4 className="font-semibold text-ev-dark mb-2">Protected Materials Include:</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                  <li>EVolution trademarks and logos</li>
                  <li>Vehicle designs and specifications</li>
                  <li>Website content and functionality</li>
                  <li>Marketing materials and documentation</li>
                  <li>Software and mobile applications</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Privacy and Data */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="mr-3" />
                Privacy and Data Protection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed">
                Your privacy is important to us. Our collection and use of personal information is governed by our 
                Privacy Policy, which is incorporated into these Terms by reference. By using our Service, you 
                consent to the collection and use of your information as described in our Privacy Policy.
              </p>
            </CardContent>
          </Card>

          {/* Indemnification */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Indemnification</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed">
                You agree to indemnify, defend, and hold harmless EVolution, its officers, directors, employees, 
                agents, and affiliates from any claims, liabilities, damages, losses, costs, or expenses arising 
                from your use of our Service, violation of these Terms, or infringement of any third-party rights.
              </p>
            </CardContent>
          </Card>

          {/* Dispute Resolution */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Dispute Resolution</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-ev-dark mb-3">Governing Law</h3>
                <p className="text-gray-600">
                  These Terms are governed by the laws of the United States and the state in which the dispute arises, 
                  without regard to conflict of law principles.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ev-dark mb-3">Arbitration</h3>
                <p className="text-gray-600">
                  Any disputes arising from these Terms or your use of our Service will be resolved through binding 
                  arbitration in accordance with the rules of the American Arbitration Association.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Termination */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Termination</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed">
                We may terminate or suspend your access to our Service immediately, without prior notice, for any 
                reason, including violation of these Terms. Upon termination, your right to use the Service will 
                cease immediately, but these Terms will remain in effect as to past use.
              </p>
            </CardContent>
          </Card>

          {/* Changes to Terms */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Modifications</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed">
                We reserve the right to modify these Terms at any time. Changes will be effective when posted on our 
                website. Your continued use of our Service after any changes constitutes acceptance of the new Terms. 
                We encourage you to review these Terms periodically.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Mail className="mr-3" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed mb-4">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div className="bg-ev-light p-4 rounded-lg space-y-2">
                <div><strong>EVolution Dealership Directory Website</strong></div>
                <div>Email: legal@evolutionnev.com</div>
                <div>Phone: 1-844-844-6638</div>
                <div>Mail: Legal Department, EVolution Dealership Directory, United States</div>
                <div className="text-sm text-gray-600 mt-2">
                  <em>Note: This contact information is for the dealership directory website only, 
                  not for EVOLUTION ELECTRIC VEHICLES the manufacturer.</em>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
