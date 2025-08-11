import { SEOHead } from "@/components/seo-head";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function FeedbackPolicy() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Feedback Policy - EVolution NEV",
    "description": "Customer feedback policy and procedures for EVolution Neighborhood Electric Vehicles.",
    "url": "https://evolutionnev.com/feedback-policy",
    "isPartOf": {
      "@type": "WebSite",
      "name": "EVolution NEV",
      "url": "https://evolutionnev.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "EVolution Neighborhood Electric Vehicles"
    }
  };

  return (
    <>
      <SEOHead 
        title="Feedback Policy - EVolution NEV"
        description="Customer feedback policy and procedures for EVolution Neighborhood Electric Vehicles."
        canonical="/feedback-policy"
        structuredData={structuredData}
      />
      
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-4xl font-bold text-ev-dark mb-8">Feedback Policy</h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-600 mb-8">
                Your feedback drives our continuous improvement. EVolution NEV values all customer input and maintains transparent processes for handling feedback, suggestions, and concerns.
              </p>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Types of Feedback We Welcome</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-ev-light p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-ev-dark mb-3">Product Feedback</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Vehicle performance experiences</li>
                      <li>• Feature requests and suggestions</li>
                      <li>• Quality concerns or issues</li>
                      <li>• Charging and maintenance feedback</li>
                    </ul>
                  </div>
                  <div className="bg-ev-light p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-ev-dark mb-3">Service Feedback</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Dealer service experiences</li>
                      <li>• Website usability suggestions</li>
                      <li>• Customer support interactions</li>
                      <li>• Process improvement ideas</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">How We Handle Your Feedback</h2>
                <div className="bg-gray-50 p-6 rounded-lg mb-6">
                  <h3 className="text-lg font-semibold text-ev-dark mb-3">Response Timeline</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• <strong>Acknowledgment:</strong> Within 24 hours</li>
                    <li>• <strong>Initial Response:</strong> Within 3-5 business days</li>
                    <li>• <strong>Resolution:</strong> Within 10-15 business days for complex issues</li>
                    <li>• <strong>Follow-up:</strong> 30 days after resolution to ensure satisfaction</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Feedback Channels</h2>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-white border border-gray-200 p-4 rounded-lg">
                    <h4 className="font-semibold text-ev-dark mb-2">Phone</h4>
                    <p className="text-gray-700">1-844-844-6638</p>
                    <p className="text-sm text-gray-500">Mon-Fri 8AM-8PM EST</p>
                  </div>
                  <div className="bg-white border border-gray-200 p-4 rounded-lg">
                    <h4 className="font-semibold text-ev-dark mb-2">Email</h4>
                    <p className="text-gray-700">info@evolutionnev.com</p>
                    <p className="text-sm text-gray-500">24/7 - Response within 24hrs</p>
                  </div>
                  <div className="bg-white border border-gray-200 p-4 rounded-lg">
                    <h4 className="font-semibold text-ev-dark mb-2">Contact Form</h4>
                    <Link href="/contact">
                      <Button className="w-full mt-2">Submit Feedback</Button>
                    </Link>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Privacy and Confidentiality</h2>
                <div className="bg-ev-light p-6 rounded-lg">
                  <ul className="space-y-3 text-gray-700">
                    <li>• All feedback is treated confidentially and used solely for improvement purposes</li>
                    <li>• Personal information is handled according to our Privacy Policy</li>
                    <li>• Testimonials are only published with explicit customer consent</li>
                    <li>• Anonymous feedback is always accepted and valued</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">How We Use Your Feedback</h2>
                <ul className="space-y-3 text-gray-700">
                  <li>• <strong>Product Development:</strong> Feature requests influence future vehicle designs</li>
                  <li>• <strong>Service Enhancement:</strong> Process improvements based on customer experiences</li>
                  <li>• <strong>Training:</strong> Staff development informed by service feedback</li>
                  <li>• <strong>Quality Control:</strong> Manufacturing and quality improvements</li>
                  <li>• <strong>Website Optimization:</strong> User experience enhancements</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Escalation Process</h2>
                <p className="text-gray-700 mb-4">
                  If you're not satisfied with the initial response to your feedback:
                </p>
                <ol className="space-y-2 text-gray-700">
                  <li>1. Request escalation to a supervisor within 5 business days</li>
                  <li>2. Senior management review within 10 business days</li>
                  <li>3. Executive team involvement for unresolved concerns</li>
                </ol>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}