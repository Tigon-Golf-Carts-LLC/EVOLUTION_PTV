import { SEOHead } from "@/components/seo-head";

export default function CorrectionsPolicy() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Corrections Policy - EVolution NEV",
    "description": "Corrections policy for EVolution Neighborhood Electric Vehicles website content and information accuracy.",
    "url": "https://evolutionnev.com/corrections-policy",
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
        title="Corrections Policy - EVolution NEV"
        description="Corrections policy for EVolution Neighborhood Electric Vehicles website content and information accuracy."
        canonical="/corrections-policy"
        structuredData={structuredData}
      />
      
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-4xl font-bold text-ev-dark mb-8">Corrections Policy</h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-600 mb-8">
                EVolution NEV is committed to maintaining accurate, up-to-date information across all our communications. When errors occur, we address them promptly and transparently.
              </p>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Our Commitment to Accuracy</h2>
                <div className="bg-ev-light p-6 rounded-lg">
                  <ul className="space-y-3 text-gray-700">
                    <li>• All vehicle specifications are verified against manufacturer data before publication</li>
                    <li>• Pricing information is cross-referenced with authorized dealers</li>
                    <li>• Safety and regulatory information complies with current federal standards</li>
                    <li>• Dealer locations and contact details are verified monthly</li>
                    <li>• Technical content is reviewed by certified NEV specialists</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Types of Corrections</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white border border-gray-200 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-ev-dark mb-3">Minor Corrections</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Spelling and grammatical errors</li>
                      <li>• Formatting inconsistencies</li>
                      <li>• Non-critical data updates</li>
                      <li>• Image caption corrections</li>
                    </ul>
                    <p className="text-sm text-gray-500 mt-3"><strong>Timeline:</strong> Within 24 hours</p>
                  </div>
                  <div className="bg-white border border-gray-200 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-ev-dark mb-3">Major Corrections</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Vehicle specifications</li>
                      <li>• Pricing information</li>
                      <li>• Safety-related content</li>
                      <li>• Dealer information</li>
                    </ul>
                    <p className="text-sm text-gray-500 mt-3"><strong>Timeline:</strong> Within 2 hours</p>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Correction Process</h2>
                <div className="bg-gray-50 p-6 rounded-lg mb-6">
                  <h3 className="text-lg font-semibold text-ev-dark mb-3">Step-by-Step Process</h3>
                  <ol className="space-y-3 text-gray-700">
                    <li>1. <strong>Error Identification:</strong> Error reported or discovered through internal review</li>
                    <li>2. <strong>Verification:</strong> Accuracy team confirms the error and determines correct information</li>
                    <li>3. <strong>Priority Assessment:</strong> Error classified as minor or major based on impact</li>
                    <li>4. <strong>Correction Implementation:</strong> Content updated across all affected platforms</li>
                    <li>5. <strong>Review:</strong> Changes reviewed by senior editorial staff</li>
                    <li>6. <strong>Notification:</strong> Significant corrections communicated to affected customers</li>
                  </ol>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">How to Report Errors</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-ev-light p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-ev-dark mb-3">Contact Methods</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• <strong>Email:</strong> corrections@evolutionnev.com</li>
                      <li>• <strong>Phone:</strong> 1-844-844-6638</li>
                      <li>• <strong>Contact Form:</strong> Use our website contact form</li>
                    </ul>
                  </div>
                  <div className="bg-ev-light p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-ev-dark mb-3">Information to Include</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Specific page URL where error appears</li>
                      <li>• Description of the incorrect information</li>
                      <li>• Correct information (if known)</li>
                      <li>• Your contact information for follow-up</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Transparency Standards</h2>
                <div className="bg-white border border-gray-200 p-6 rounded-lg">
                  <ul className="space-y-3 text-gray-700">
                    <li>• <strong>Acknowledgment:</strong> All correction requests acknowledged within 4 hours</li>
                    <li>• <strong>Investigation:</strong> Thorough review of reported errors</li>
                    <li>• <strong>Communication:</strong> Reporter notified of correction status and timeline</li>
                    <li>• <strong>Follow-up:</strong> Confirmation when correction is complete</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Prevention Measures</h2>
                <ul className="space-y-3 text-gray-700">
                  <li>• <strong>Regular Audits:</strong> Monthly content accuracy reviews</li>
                  <li>• <strong>Source Verification:</strong> All information traced to authoritative sources</li>
                  <li>• <strong>Editorial Review:</strong> Multiple review stages before publication</li>
                  <li>• <strong>Staff Training:</strong> Ongoing accuracy training for all content creators</li>
                  <li>• <strong>Technology Tools:</strong> Automated checking systems for common errors</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Customer Impact</h2>
                <p className="text-gray-700 mb-4">
                  For corrections that may have affected customer decisions or experiences:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li>• Direct communication to affected customers within 24 hours</li>
                  <li>• Explanation of the error and correct information</li>
                  <li>• Any necessary remedial actions or compensation</li>
                  <li>• Clear timeline for resolution if further action is required</li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}