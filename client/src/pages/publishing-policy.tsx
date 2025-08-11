import { SEOHead } from "@/components/seo-head";

export default function PublishingPolicy() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Publishing Policy - EVolution NEV",
    "description": "Publishing policy and content guidelines for EVolution Neighborhood Electric Vehicles website and communications.",
    "url": "https://evolutionnev.com/publishing-policy",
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
        title="Publishing Policy - EVolution NEV"
        description="Publishing policy and content guidelines for EVolution Neighborhood Electric Vehicles website and communications."
        canonical="/publishing-policy"
        structuredData={structuredData}
      />
      
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-4xl font-bold text-ev-dark mb-8">Publishing Policy</h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-600 mb-8">
                EVolution Neighborhood Electric Vehicles maintains strict publishing standards to ensure accurate, helpful, and reliable information for our customers and partners.
              </p>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Content Standards</h2>
                <ul className="space-y-3 text-gray-700">
                  <li>• All vehicle specifications and pricing information is verified against manufacturer data</li>
                  <li>• Technical details are reviewed by certified NEV specialists before publication</li>
                  <li>• Safety information complies with federal LSV (Low Speed Vehicle) regulations</li>
                  <li>• Customer testimonials and reviews are authentic and unmodified</li>
                  <li>• All images are properly licensed or owned by EVolution NEV</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Editorial Process</h2>
                <div className="bg-ev-light p-6 rounded-lg mb-6">
                  <h3 className="text-lg font-semibold text-ev-dark mb-3">Review Stages</h3>
                  <ol className="space-y-2 text-gray-700">
                    <li>1. Technical accuracy review by NEV specialists</li>
                    <li>2. Legal compliance verification</li>
                    <li>3. Customer experience validation</li>
                    <li>4. Final editorial approval</li>
                  </ol>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Information Sources</h2>
                <ul className="space-y-3 text-gray-700">
                  <li>• Official Evolution manufacturer specifications</li>
                  <li>• Federal DOT and EPA regulatory guidelines</li>
                  <li>• State and local NEV regulations</li>
                  <li>• Authorized dealer network feedback</li>
                  <li>• Customer surveys and feedback forms</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Update Policy</h2>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-700 mb-4">
                    We commit to keeping all published information current and accurate:
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Vehicle specifications updated within 48 hours of manufacturer changes</li>
                    <li>• Pricing information verified monthly</li>
                    <li>• Dealer locations and contact information updated weekly</li>
                    <li>• Safety and regulatory information monitored continuously</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Contact</h2>
                <p className="text-gray-700">
                  For questions about our publishing standards or to report inaccuracies, contact us at{" "}
                  <a href="mailto:info@evolutionnev.com" className="text-ev-green hover:text-ev-orange">
                    info@evolutionnev.com
                  </a>
                  {" "}or call 1-844-844-6638.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}