import { SEOHead } from "@/components/seo-head";

export default function EthicsPolicy() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Ethics Policy - EVolution NEV",
    "description": "Ethics and conduct policy for EVolution Neighborhood Electric Vehicles employees, dealers, and business practices.",
    "url": "https://evolutionnev.com/ethics-policy",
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
        title="Ethics Policy - EVolution NEV"
        description="Ethics and conduct policy for EVolution Neighborhood Electric Vehicles employees, dealers, and business practices."
        canonical="/ethics-policy"
        structuredData={structuredData}
      />
      
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-4xl font-bold text-ev-dark mb-8">Ethics Policy</h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-600 mb-8">
                EVolution NEV maintains the highest ethical standards in all business practices, relationships, and operations. This policy guides our conduct and ensures integrity across our organization.
              </p>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Core Ethical Principles</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-ev-light p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-ev-dark mb-3">Integrity</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Honest and transparent communication</li>
                      <li>• Truthful advertising and marketing</li>
                      <li>• Accurate product information</li>
                      <li>• Fair pricing practices</li>
                    </ul>
                  </div>
                  <div className="bg-ev-light p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-ev-dark mb-3">Accountability</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Responsibility for actions and decisions</li>
                      <li>• Commitment to quality and safety</li>
                      <li>• Environmental stewardship</li>
                      <li>• Customer satisfaction focus</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Business Conduct Standards</h2>
                <div className="bg-white border border-gray-200 p-6 rounded-lg mb-6">
                  <h3 className="text-lg font-semibold text-ev-dark mb-3">Customer Relations</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Honest representation of vehicle capabilities and specifications</li>
                    <li>• Transparent pricing with no hidden fees</li>
                    <li>• Prompt response to customer concerns and complaints</li>
                    <li>• Respect for customer privacy and confidentiality</li>
                    <li>• Fair treatment regardless of customer background</li>
                  </ul>
                </div>

                <div className="bg-white border border-gray-200 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-ev-dark mb-3">Dealer Relations</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Fair dealer agreements and support</li>
                    <li>• Consistent territory and pricing policies</li>
                    <li>• Ongoing training and development support</li>
                    <li>• Open communication channels</li>
                    <li>• Respect for dealer independence</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Conflicts of Interest</h2>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-700 mb-4">
                    All employees and dealers must avoid conflicts of interest and disclose potential conflicts:
                  </p>
                  <ul className="space-y-3 text-gray-700">
                    <li>• <strong>Financial Interests:</strong> No personal financial stake in competing businesses</li>
                    <li>• <strong>Gifts and Entertainment:</strong> No acceptance of inappropriate gifts from vendors or customers</li>
                    <li>• <strong>Business Opportunities:</strong> Company opportunities offered to the company first</li>
                    <li>• <strong>Family Relations:</strong> Disclosure of family members in business relationships</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Confidentiality and Data Protection</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white border border-gray-200 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-ev-dark mb-3">Customer Information</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Secure storage of personal data</li>
                      <li>• Limited access on need-to-know basis</li>
                      <li>• No sharing without explicit consent</li>
                      <li>• Compliance with privacy regulations</li>
                    </ul>
                  </div>
                  <div className="bg-white border border-gray-200 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-ev-dark mb-3">Business Information</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Protection of proprietary information</li>
                      <li>• Confidential dealer agreements</li>
                      <li>• Secure document handling</li>
                      <li>• Responsible information sharing</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Legal Compliance</h2>
                <div className="bg-ev-light p-6 rounded-lg">
                  <p className="text-gray-700 mb-4">
                    EVolution NEV operates in full compliance with all applicable laws and regulations:
                  </p>
                  <ul className="space-y-3 text-gray-700">
                    <li>• <strong>Vehicle Safety:</strong> All NEVs meet federal LSV safety standards</li>
                    <li>• <strong>Environmental:</strong> Compliance with EPA and state environmental regulations</li>
                    <li>• <strong>Employment:</strong> Fair labor practices and equal opportunity employment</li>
                    <li>• <strong>Consumer Protection:</strong> Truth in advertising and fair business practices</li>
                    <li>• <strong>Financial:</strong> Accurate financial reporting and tax compliance</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Environmental Responsibility</h2>
                <ul className="space-y-3 text-gray-700">
                  <li>• Promotion of zero-emission transportation solutions</li>
                  <li>• Sustainable business practices and operations</li>
                  <li>• Responsible disposal and recycling of materials</li>
                  <li>• Support for clean energy initiatives</li>
                  <li>• Education about environmental benefits of NEVs</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Reporting Violations</h2>
                <div className="bg-white border border-gray-200 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-ev-dark mb-3">How to Report</h3>
                  <p className="text-gray-700 mb-4">
                    We encourage reporting of ethical concerns through multiple channels:
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li>• <strong>Direct Supervisor:</strong> Immediate management discussion</li>
                    <li>• <strong>Ethics Hotline:</strong> 1-844-ETHICS-1 (1-844-384-4271)</li>
                    <li>• <strong>Email:</strong> ethics@evolutionnev.com</li>
                    <li>• <strong>Anonymous Reporting:</strong> Online portal available</li>
                  </ul>
                  <p className="text-sm text-gray-500 mt-4">
                    All reports are investigated promptly and confidentially. No retaliation against good faith reporters.
                  </p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Training and Awareness</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-ev-dark mb-2">Required Training</h4>
                    <ul className="space-y-1 text-gray-700 text-sm">
                      <li>• Annual ethics training for all employees</li>
                      <li>• New employee orientation program</li>
                      <li>• Dealer ethics certification</li>
                      <li>• Leadership ethics workshops</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-ev-dark mb-2">Resources</h4>
                    <ul className="space-y-1 text-gray-700 text-sm">
                      <li>• Ethics policy handbook</li>
                      <li>• Decision-making guidelines</li>
                      <li>• Case study materials</li>
                      <li>• Regular policy updates</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Policy Enforcement</h2>
                <p className="text-gray-700 mb-4">
                  Violations of this ethics policy may result in disciplinary action up to and including termination of employment or dealer agreements. The severity of consequences depends on the nature and impact of the violation.
                </p>
                <p className="text-gray-700">
                  This policy is reviewed annually and updated as needed to reflect current best practices and legal requirements.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}