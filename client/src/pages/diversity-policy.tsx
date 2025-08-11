import { SEOHead } from "@/components/seo-head";

export default function DiversityPolicy() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Diversity Policy - EVolution NEV",
    "description": "Diversity, equity, and inclusion policy for EVolution Neighborhood Electric Vehicles organization.",
    "url": "https://evolutionnev.com/diversity-policy",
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
        title="Diversity Policy - EVolution NEV"
        description="Diversity, equity, and inclusion policy for EVolution Neighborhood Electric Vehicles organization."
        canonical="/diversity-policy"
        structuredData={structuredData}
      />
      
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-4xl font-bold text-ev-dark mb-8">Diversity & Inclusion Policy</h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-600 mb-8">
                EVolution NEV is committed to creating an inclusive environment that values diversity in all its forms and provides equal opportunities for all employees, dealers, and customers.
              </p>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Our Commitment</h2>
                <div className="bg-ev-light p-6 rounded-lg">
                  <p className="text-gray-700 mb-4">
                    We believe that diversity drives innovation, enhances customer service, and strengthens our communities. EVolution NEV is committed to:
                  </p>
                  <ul className="space-y-3 text-gray-700">
                    <li>• Fostering an inclusive workplace where all individuals are valued and respected</li>
                    <li>• Providing equal employment opportunities regardless of background</li>
                    <li>• Building a diverse dealer network that reflects our customer communities</li>
                    <li>• Serving all customers with dignity and respect</li>
                    <li>• Supporting community initiatives that promote diversity and inclusion</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Equal Opportunity Employment</h2>
                <div className="bg-gray-50 p-6 rounded-lg mb-6">
                  <p className="text-gray-700 mb-4">
                    EVolution NEV provides equal employment opportunities to all employees and applicants without regard to:
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <ul className="space-y-2 text-gray-700">
                      <li>• Race, color, ethnicity</li>
                      <li>• Gender, gender identity, expression</li>
                      <li>• Sexual orientation</li>
                      <li>• Religion or belief system</li>
                      <li>• Age</li>
                    </ul>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Disability status</li>
                      <li>• Veteran status</li>
                      <li>• National origin</li>
                      <li>• Pregnancy or family status</li>
                      <li>• Political affiliation</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Workplace Culture</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white border border-gray-200 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-ev-dark mb-3">Inclusive Environment</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Open communication and collaboration</li>
                      <li>• Respectful treatment of all individuals</li>
                      <li>• Zero tolerance for discrimination</li>
                      <li>• Cultural awareness programs</li>
                    </ul>
                  </div>
                  <div className="bg-white border border-gray-200 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-ev-dark mb-3">Professional Development</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Equal access to training opportunities</li>
                      <li>• Mentorship and leadership programs</li>
                      <li>• Career advancement support</li>
                      <li>• Skills development initiatives</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Dealer Network Diversity</h2>
                <div className="bg-ev-light p-6 rounded-lg">
                  <p className="text-gray-700 mb-4">
                    We actively encourage and support diverse dealer ownership and management:
                  </p>
                  <ul className="space-y-3 text-gray-700">
                    <li>• Minority-owned business development programs</li>
                    <li>• Women-owned business support initiatives</li>
                    <li>• Veteran entrepreneur opportunities</li>
                    <li>• Community-based dealer development</li>
                    <li>• Financing assistance for diverse dealers</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Customer Service Excellence</h2>
                <ul className="space-y-3 text-gray-700">
                  <li>• Multilingual customer support capabilities</li>
                  <li>• Accessibility accommodations for customers with disabilities</li>
                  <li>• Cultural sensitivity training for all customer-facing staff</li>
                  <li>• Inclusive marketing and communication practices</li>
                  <li>• Community-specific outreach programs</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Reporting and Accountability</h2>
                <div className="bg-white border border-gray-200 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-ev-dark mb-3">Reporting Concerns</h3>
                  <p className="text-gray-700 mb-4">
                    We encourage reporting of any discrimination, harassment, or bias incidents:
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Direct supervisor reporting</li>
                    <li>• Human Resources department</li>
                    <li>• Anonymous reporting hotline</li>
                    <li>• External compliance officer</li>
                  </ul>
                  <p className="text-sm text-gray-500 mt-4">
                    All reports are investigated promptly and confidentially with no retaliation against reporters.
                  </p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Community Engagement</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-ev-dark mb-2">Partnerships</h4>
                    <ul className="space-y-1 text-gray-700 text-sm">
                      <li>• Minority business organizations</li>
                      <li>• Educational institutions</li>
                      <li>• Community development groups</li>
                      <li>• Professional associations</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-ev-dark mb-2">Initiatives</h4>
                    <ul className="space-y-1 text-gray-700 text-sm">
                      <li>• Scholarship programs</li>
                      <li>• Internship opportunities</li>
                      <li>• Community event sponsorships</li>
                      <li>• Educational workshops</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Policy Implementation</h2>
                <p className="text-gray-700 mb-4">
                  This policy is reviewed annually and updated as needed. All employees, dealers, and partners receive training on diversity and inclusion principles.
                </p>
                <p className="text-gray-700">
                  For questions about our diversity policy or to report concerns, contact us at{" "}
                  <a href="mailto:hr@evolutionnev.com" className="text-ev-green hover:text-ev-orange">
                    hr@evolutionnev.com
                  </a>
                  {" "}or 1-844-844-6638.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}