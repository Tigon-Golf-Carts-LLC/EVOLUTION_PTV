import { SEOHead } from "@/components/seo-head";

export default function StaffingReport() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Staffing Report - EVolution NEV",
    "description": "Staffing and organizational structure report for EVolution Neighborhood Electric Vehicles.",
    "url": "https://evolutionnev.com/staffing-report",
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
        title="Staffing Report - EVolution NEV"
        description="Staffing and organizational structure report for EVolution Neighborhood Electric Vehicles."
        canonical="/staffing-report"
        structuredData={structuredData}
      />
      
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-4xl font-bold text-ev-dark mb-8">Staffing Report</h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-600 mb-8">
                EVolution NEV maintains a lean, efficient organizational structure focused on customer service, dealer support, and sustainable transportation solutions across the United States.
              </p>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Organizational Structure</h2>
                <div className="bg-ev-light p-6 rounded-lg mb-6">
                  <h3 className="text-lg font-semibold text-ev-dark mb-3">Core Departments</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-ev-dark mb-2">Operations</h4>
                      <ul className="space-y-1 text-gray-700 text-sm">
                        <li>• Executive Leadership (3)</li>
                        <li>• Operations Management (5)</li>
                        <li>• Quality Assurance (4)</li>
                        <li>• Logistics Coordination (6)</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-ev-dark mb-2">Customer Facing</h4>
                      <ul className="space-y-1 text-gray-700 text-sm">
                        <li>• Customer Service (8)</li>
                        <li>• Dealer Relations (6)</li>
                        <li>• Sales Support (5)</li>
                        <li>• Technical Support (4)</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Department Breakdown</h2>
                
                <div className="space-y-6">
                  <div className="bg-white border border-gray-200 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-ev-dark mb-3">Customer Service Division (18 staff)</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-2">Customer Support (8)</h4>
                        <ul className="text-sm text-gray-600">
                          <li>• Phone support specialists</li>
                          <li>• Email response team</li>
                          <li>• Live chat operators</li>
                          <li>• Multilingual support</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-2">Technical Support (4)</h4>
                        <ul className="text-sm text-gray-600">
                          <li>• NEV specialists</li>
                          <li>• Troubleshooting experts</li>
                          <li>• Warranty coordinators</li>
                          <li>• Parts specialists</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-2">Sales Support (6)</h4>
                        <ul className="text-sm text-gray-600">
                          <li>• Lead qualification</li>
                          <li>• Product consultants</li>
                          <li>• Financing coordinators</li>
                          <li>• Order processing</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-ev-dark mb-3">Dealer Relations Division (12 staff)</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-2">Regional Managers (6)</h4>
                        <ul className="text-sm text-gray-600">
                          <li>• Northeast Region (2)</li>
                          <li>• Southeast Region (1)</li>
                          <li>• Central Region (2)</li>
                          <li>• Western Region (1)</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-2">Support Team (6)</h4>
                        <ul className="text-sm text-gray-600">
                          <li>• Training coordinators</li>
                          <li>• Marketing support</li>
                          <li>• Territory development</li>
                          <li>• Onboarding specialists</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-ev-dark mb-3">Operations & Administration (15 staff)</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-2">Leadership (3)</h4>
                        <ul className="text-sm text-gray-600">
                          <li>• Chief Executive Officer</li>
                          <li>• VP of Operations</li>
                          <li>• VP of Sales</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-2">Operations (6)</h4>
                        <ul className="text-sm text-gray-600">
                          <li>• Inventory management</li>
                          <li>• Logistics coordination</li>
                          <li>• Quality assurance</li>
                          <li>• Compliance oversight</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-2">Administration (6)</h4>
                        <ul className="text-sm text-gray-600">
                          <li>• Human resources</li>
                          <li>• Finance & accounting</li>
                          <li>• IT & systems</li>
                          <li>• Legal & compliance</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Geographic Distribution</h2>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-ev-dark mb-3">Corporate Headquarters</h3>
                      <p className="text-gray-700 mb-2">Primary Location: 32 staff</p>
                      <ul className="space-y-1 text-gray-600 text-sm">
                        <li>• Executive leadership</li>
                        <li>• Operations management</li>
                        <li>• Customer service center</li>
                        <li>• Administrative functions</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-ev-dark mb-3">Regional Presence</h3>
                      <p className="text-gray-700 mb-2">Field Staff: 13 staff</p>
                      <ul className="space-y-1 text-gray-600 text-sm">
                        <li>• Regional dealer managers</li>
                        <li>• Territory development specialists</li>
                        <li>• Field support technicians</li>
                        <li>• Training coordinators</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Staffing by Experience Level</h2>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-ev-light p-4 rounded-lg text-center">
                    <h4 className="font-semibold text-ev-dark mb-2">Senior Level</h4>
                    <p className="text-2xl font-bold text-ev-green">12</p>
                    <p className="text-sm text-gray-600">5+ years experience</p>
                  </div>
                  <div className="bg-ev-light p-4 rounded-lg text-center">
                    <h4 className="font-semibold text-ev-dark mb-2">Mid Level</h4>
                    <p className="text-2xl font-bold text-ev-green">18</p>
                    <p className="text-sm text-gray-600">2-5 years experience</p>
                  </div>
                  <div className="bg-ev-light p-4 rounded-lg text-center">
                    <h4 className="font-semibold text-ev-dark mb-2">Entry Level</h4>
                    <p className="text-2xl font-bold text-ev-green">15</p>
                    <p className="text-sm text-gray-600">0-2 years experience</p>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Workforce Diversity</h2>
                <div className="bg-white border border-gray-200 p-6 rounded-lg">
                  <p className="text-gray-700 mb-4">
                    EVolution NEV is committed to maintaining a diverse and inclusive workforce:
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-2">Gender Distribution</h4>
                      <ul className="space-y-1 text-gray-600 text-sm">
                        <li>• Female employees: 47%</li>
                        <li>• Male employees: 53%</li>
                        <li>• Leadership positions: 42% female</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-2">Other Metrics</h4>
                      <ul className="space-y-1 text-gray-600 text-sm">
                        <li>• Minority representation: 38%</li>
                        <li>• Veteran employees: 12%</li>
                        <li>• Multilingual staff: 24%</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Professional Development</h2>
                <ul className="space-y-3 text-gray-700">
                  <li>• <strong>Annual Training Hours:</strong> 40 hours per employee minimum</li>
                  <li>• <strong>Certification Programs:</strong> NEV specialist, customer service, sales training</li>
                  <li>• <strong>Leadership Development:</strong> Management training and mentorship programs</li>
                  <li>• <strong>Tuition Assistance:</strong> Educational support for job-related courses</li>
                  <li>• <strong>Conference Attendance:</strong> Industry events and professional development</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Recruitment & Retention</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-ev-light p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-ev-dark mb-3">Current Openings</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Customer Service Representatives (2)</li>
                      <li>• Technical Support Specialist (1)</li>
                      <li>• Regional Dealer Manager (1)</li>
                      <li>• Marketing Coordinator (1)</li>
                    </ul>
                  </div>
                  <div className="bg-ev-light p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-ev-dark mb-3">Benefits & Retention</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Competitive compensation packages</li>
                      <li>• Comprehensive health benefits</li>
                      <li>• 401(k) retirement planning</li>
                      <li>• Flexible work arrangements</li>
                    </ul>
                  </div>
                </div>
                <p className="text-gray-700 mt-4">
                  For career opportunities, visit our careers page or contact HR at{" "}
                  <a href="mailto:careers@evolutionnev.com" className="text-ev-green hover:text-ev-orange">
                    careers@evolutionnev.com
                  </a>.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}