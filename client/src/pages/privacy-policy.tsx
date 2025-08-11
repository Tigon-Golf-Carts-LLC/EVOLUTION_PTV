import { SEOHead } from "@/components/seo-head";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Shield, Eye, Lock, Users, Mail, AlertTriangle, FileText, Database, Globe } from "lucide-react";

export default function PrivacyPolicy() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Privacy Policy - EVolution Electric Vehicles",
    "description": "EVolution's privacy policy outlines how we collect, use, and protect your personal information",
    "dateModified": "2024-01-01",
    "publisher": {
      "@type": "Organization",
      "name": "EVolution Neighborhood Electric Vehicles"
    }
  };

  return (
    <>
      <SEOHead
        title="Privacy Policy | EVolution Electric Vehicles"
        description="Learn how EVolution protects your privacy and handles your personal information. Our comprehensive privacy policy outlines data collection, usage, and protection practices."
        keywords="privacy policy, data protection, personal information, EVolution privacy"
        structuredData={structuredData}
        canonical="https://evolutionmsv.com/privacy-policy"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <h1 className="text-3xl lg:text-4xl font-bold text-ev-dark mb-4 flex items-center justify-center">
                <Shield className="mr-3" />
                Privacy Policy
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
                This privacy policy applies solely to this dealership directory website and does not cover 
                data practices of EVOLUTION ELECTRIC VEHICLES the manufacturer or individual dealer websites.
              </p>
            </CardContent>
          </Card>

          {/* Introduction */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Eye className="mr-3" />
                Our Commitment to Your Privacy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed">
                This dealership directory website ("we," "us," or "our") is committed to protecting 
                your privacy and ensuring the security of your personal information. This Privacy Policy explains how we 
                collect, use, disclose, and safeguard your information when you visit our website, use our services, 
                or interact with authorized dealers listed on our platform. By using this website, you consent to the 
                data practices described in this Privacy Policy.
              </p>
            </CardContent>
          </Card>

          {/* Information We Collect */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Information We Collect</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-ev-dark mb-3">Personal Information You Provide</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>Contact information (name, email address, phone number, mailing address)</li>
                  <li>Vehicle preferences and purchasing interests</li>
                  <li>Dealer inquiry and appointment requests</li>
                  <li>Customer service communications</li>
                  <li>Financing and credit application information</li>
                  <li>Warranty and service request details</li>
                </ul>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-semibold text-ev-dark mb-3">Automatically Collected Information</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>IP address and device information</li>
                  <li>Browser type and operating system</li>
                  <li>Website usage patterns and preferences</li>
                  <li>Pages visited and time spent on our website</li>
                  <li>Referring website and search terms</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* How We Use Information */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>How We Use Your Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-blue-800 mb-2">Legal Basis for Processing (GDPR/CCPA Compliance):</h4>
                <p className="text-blue-700 text-sm">
                  We process your information based on legitimate business interests, contractual necessity, 
                  legal compliance, and your explicit consent where required by applicable privacy laws.
                </p>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>Provide and improve our dealership directory services</li>
                <li>Connect you with authorized dealers for vehicle inquiries</li>
                <li>Process and respond to your service requests and communications</li>
                <li>Send important updates about dealer listings and services (with consent)</li>
                <li>Respond to customer service inquiries and support requests</li>
                <li>Conduct website analytics and improve user experience</li>
                <li>Comply with legal obligations and regulatory requirements</li>
                <li>Protect against fraud, unauthorized access, and security threats</li>
                <li>Send promotional materials about dealers and services (with explicit consent)</li>
                <li>Maintain accurate dealer directory listings and contact information</li>
              </ul>
            </CardContent>
          </Card>

          {/* Information Sharing */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Information Sharing and Disclosure</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-ev-dark mb-3">Authorized Dealers</h3>
                <p className="text-gray-600">
                  We may share your contact information and vehicle preferences with our authorized dealers 
                  to facilitate sales, service, and support requests.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-ev-dark mb-3">Service Providers</h3>
                <p className="text-gray-600">
                  We work with trusted third-party service providers for payment processing, marketing, 
                  analytics, and customer support. These providers are contractually required to protect 
                  your information.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-ev-dark mb-3">Legal Requirements</h3>
                <p className="text-gray-600">
                  We may disclose your information when required by law, court order, or to protect our 
                  rights, property, or safety, or that of our customers and the public.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Data Security */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Lock className="mr-3" />
                Data Security
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed mb-4">
                We implement industry-standard security measures to protect your personal information against 
                unauthorized access, alteration, disclosure, or destruction. Our security practices include:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>SSL encryption for data transmission</li>
                <li>Secure data storage with access controls</li>
                <li>Regular security audits and updates</li>
                <li>Employee training on data protection</li>
                <li>Incident response procedures</li>
              </ul>
            </CardContent>
          </Card>

          {/* Your Rights */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="mr-3" />
                Your Privacy Rights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed mb-4">
                Depending on your location, you may have the following rights regarding your personal information:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>Access to the personal information we have about you</li>
                <li>Correction of inaccurate or incomplete information</li>
                <li>Deletion of your personal information</li>
                <li>Restriction of processing activities</li>
                <li>Data portability</li>
                <li>Opt-out of marketing communications</li>
                <li>Withdraw consent where applicable</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-4">
                To exercise these rights, please contact us using the information provided below.
              </p>
            </CardContent>
          </Card>

          {/* Cookies */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Cookies and Tracking Technologies</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed mb-4">
                We use cookies and similar technologies to enhance your website experience, analyze usage, 
                and provide personalized content. You can control cookie settings through your browser preferences.
              </p>
              <div className="bg-ev-light p-4 rounded-lg">
                <h4 className="font-semibold text-ev-dark mb-2">Types of Cookies We Use:</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                  <li>Essential cookies for website functionality</li>
                  <li>Analytics cookies to understand website usage</li>
                  <li>Marketing cookies for personalized advertising</li>
                  <li>Preference cookies to remember your settings</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Children's Privacy */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Children's Privacy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed">
                Our services are not intended for children under 13 years of age. We do not knowingly collect 
                personal information from children under 13. If you become aware that a child has provided us 
                with personal information, please contact us immediately.
              </p>
            </CardContent>
          </Card>

          {/* Data Retention */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="mr-3" />
                Data Retention and Deletion
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600 leading-relaxed">
                We retain personal information only as long as necessary to fulfill the purposes outlined in this 
                Privacy Policy or as required by law. Our retention practices include:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>Contact information: Retained until you request deletion or opt-out</li>
                <li>Website analytics data: Retained for up to 24 months</li>
                <li>Customer service records: Retained for up to 7 years for legal compliance</li>
                <li>Marketing preferences: Retained until you withdraw consent</li>
              </ul>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
                <p className="text-green-800 font-semibold">Right to Data Deletion:</p>
                <p className="text-green-700 text-sm mt-1">
                  You may request deletion of your personal information at any time. We will comply within 30 days 
                  unless legally required to retain certain information.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Third-Party Links */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Globe className="mr-3" />
                Third-Party Links and Services
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                <p className="text-yellow-800 font-semibold">Important Notice:</p>
                <p className="text-yellow-700 text-sm mt-1">
                  Our website contains links to dealer websites, manufacturer sites, and other third-party services. 
                  This Privacy Policy does NOT apply to those external sites.
                </p>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                We are not responsible for the privacy practices or content of third-party websites. We strongly 
                encourage you to review the privacy policies of any external sites you visit through our links.
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>Individual dealer websites have their own privacy policies</li>
                <li>Manufacturer websites operate under separate privacy terms</li>
                <li>Social media platforms have their own data collection practices</li>
                <li>Payment processors maintain separate privacy and security standards</li>
              </ul>
            </CardContent>
          </Card>

          {/* CCPA/GDPR Compliance */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="mr-3" />
                Privacy Law Compliance (CCPA/GDPR/State Laws)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-ev-dark mb-3">California Privacy Rights (CCPA)</h3>
                <p className="text-gray-600 mb-3">
                  California residents have the right to know, delete, and opt-out of the sale of personal information. 
                  We do NOT sell personal information to third parties.
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-blue-800 text-sm">
                    <strong>CCPA Rights:</strong> Access, deletion, portability, non-discrimination, and opt-out of sales
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-ev-dark mb-3">European Privacy Rights (GDPR)</h3>
                <p className="text-gray-600 mb-3">
                  EU residents have enhanced privacy rights under the General Data Protection Regulation (GDPR).
                </p>
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                  <p className="text-purple-800 text-sm">
                    <strong>GDPR Rights:</strong> Access, rectification, erasure, portability, restriction, objection, and withdrawal of consent
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-ev-dark mb-3">Other State Privacy Laws</h3>
                <p className="text-gray-600">
                  We comply with all applicable state privacy laws including Virginia CDPA, Colorado CPA, and Connecticut CTDPA.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* International Data Transfers */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>International Data Transfers</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed mb-4">
                Your information may be transferred to and processed in countries other than your country of residence. 
                We implement appropriate safeguards to protect your information during international transfers.
              </p>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-2">Transfer Safeguards:</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                  <li>Standard contractual clauses approved by regulatory authorities</li>
                  <li>Adequacy decisions for transfers to approved countries</li>
                  <li>Industry-standard encryption during data transmission</li>
                  <li>Regular compliance audits of international service providers</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Limitation of Liability */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="mr-3 text-red-600" />
                Privacy-Related Limitation of Liability
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                <p className="text-red-800 font-semibold leading-relaxed">
                  <strong>LIMITATION OF LIABILITY:</strong> TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE FOR ANY 
                  INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM PRIVACY BREACHES, 
                  DATA LOSS, OR UNAUTHORIZED ACCESS TO YOUR INFORMATION.
                </p>
              </div>
              <p className="text-gray-600 leading-relaxed">
                While we implement reasonable security measures, no system is completely secure. You acknowledge that 
                any data transmission over the internet carries inherent risks. Our total liability for privacy-related 
                claims shall not exceed the amount you paid for services that gave rise to the claim, if any.
              </p>
            </CardContent>
          </Card>

          {/* Updates */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Policy Updates</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed mb-4">
                We may update this Privacy Policy from time to time to reflect changes in our practices, legal 
                requirements, or business operations. We will notify you of any material changes by:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-600 mb-4">
                <li>Posting the updated policy on our website with a new "Last updated" date</li>
                <li>Sending email notification for significant changes (if you've provided consent)</li>
                <li>Displaying a prominent notice on our website for major policy revisions</li>
              </ul>
              <p className="text-gray-600 leading-relaxed">
                Your continued use of our services after any changes constitutes acceptance of the updated policy. 
                If you disagree with changes, please discontinue use of our services.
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
                If you have any questions about this Privacy Policy, wish to exercise your privacy rights, 
                or need to report a privacy concern, please contact us:
              </p>
              <div className="bg-ev-light p-4 rounded-lg space-y-2">
                <div><strong>EVolution Dealership Directory Website</strong></div>
                <div>Privacy Officer Email: privacy@evolutionnev.com</div>
                <div>General Contact: 1-844-844-6638</div>
                <div>Mail: Privacy Department, EVolution Dealership Directory, United States</div>
                <div className="text-sm text-gray-600 mt-3">
                  <em>Note: This contact information is for the dealership directory website privacy matters only, 
                  not for EVOLUTION ELECTRIC VEHICLES the manufacturer.</em>
                </div>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                <p className="text-blue-800 font-semibold">Response Time Commitment:</p>
                <p className="text-blue-700 text-sm mt-1">
                  We will respond to privacy-related inquiries within 30 days as required by applicable privacy laws. 
                  For urgent security concerns, please call our main number.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
