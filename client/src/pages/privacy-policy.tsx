import { SEOHead } from "@/components/seo-head";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Shield, Eye, Lock, Users, Mail } from "lucide-react";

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
        canonical="https://evolutionnev.com/privacy-policy"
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
                EVolution Neighborhood Electric Vehicles ("EVolution," "we," "us," or "our") is committed to protecting 
                your privacy and ensuring the security of your personal information. This Privacy Policy explains how we 
                collect, use, disclose, and safeguard your information when you visit our website, use our services, 
                or interact with our authorized dealers.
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
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>Provide and improve our products and services</li>
                <li>Process vehicle sales, financing, and warranty requests</li>
                <li>Connect you with authorized dealers in your area</li>
                <li>Send important updates about your vehicle or service</li>
                <li>Respond to customer service inquiries and support requests</li>
                <li>Conduct market research and analyze website usage</li>
                <li>Comply with legal obligations and regulatory requirements</li>
                <li>Protect against fraud and unauthorized access</li>
                <li>Send promotional materials (with your consent)</li>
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

          {/* Updates */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Policy Updates</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed">
                We may update this Privacy Policy from time to time to reflect changes in our practices or legal 
                requirements. We will notify you of any material changes by posting the updated policy on our website 
                and updating the "Last updated" date. Your continued use of our services after any changes constitutes 
                acceptance of the updated policy.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Mail className="mr-3" />
                Contact Us
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed mb-4">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="bg-ev-light p-4 rounded-lg space-y-2">
                <div><strong>EVolution Neighborhood Electric Vehicles</strong></div>
                <div>Email: privacy@evolutionnev.com</div>
                <div>Phone: 1-800-EVOLUTION</div>
                <div>Mail: Privacy Officer, EVolution NEV, United States</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
