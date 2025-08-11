import { SEOHead } from "@/components/seo-head";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function FAQ() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "name": "Frequently Asked Questions - EVolution MSV",
    "description": "Comprehensive FAQ about Evolution Medium Speed Vehicles including range, charging, maintenance, safety, and customization.",
    "url": "https://evolutionmsv.com/faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is an EVolution Medium Speed Vehicle (MSV)?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "An EVolution MSV is an eco-friendly electric vehicle designed for medium-speed travel. These vehicles are perfect for local roads and community use."
        }
      },
      {
        "@type": "Question", 
        "name": "How fast can EVolution MSVs go?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "These vehicles typically reach speeds of 20–25mph, making them ideal for neighborhood and community road use."
        }
      },
      {
        "@type": "Question",
        "name": "Are EVolution MSVs street legal?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "EVolution MSVs are street legal on many local and community roads, providing safe and legal transportation for your daily needs."
        }
      },
      {
        "@type": "Question",
        "name": "How far can an MSV travel on a charge?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ranges vary by model—up to 60 miles per charge depending on terrain, load, and driving conditions."
        }
      },
      {
        "@type": "Question",
        "name": "How long is the charging time?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Charging generally takes 6–8 hours using a standard household outlet with included charging equipment."
        }
      }
    ],
    "isPartOf": {
      "@type": "WebSite",
      "name": "EVolution MSV",
      "url": "https://evolutionmsv.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "EVolution Neighborhood Electric Vehicles"
    }
  };

  const faqData = [
    {
      question: "What is an Evolution Neighborhood Vehicle (NEV)?",
      answer: "An Evolution NEV is a fully electric, low-speed vehicle designed for local roads and communities. These vehicles are built for neighborhood use with street-legal certification for areas where posted speed limits are 35mph or lower."
    },
    {
      question: "Are Evolution NEVs street-legal?",
      answer: "Most Evolution NEVs come equipped with all required safety features to be street-legal in areas where the posted speed limit is 35mph or lower, including headlights, taillights, turn signals, mirrors, seat belts, and VIN numbers."
    },
    {
      question: "How far can I drive on a full charge?",
      answer: "Depending on your battery pack, Evolution NEVs often offer a range between 25 to 75 miles per charge. Range varies based on model, battery type, terrain, load, and driving conditions."
    },
    {
      question: "How long does it take to charge an Evolution NEV?",
      answer: "Charging typically takes about 6-8 hours using a standard household outlet. Some models feature smart chargers for faster and more reliable charging with automatic shutoff when complete."
    },
    {
      question: "What sets Evolution NEVs apart from competitors?",
      answer: "Key features include standard lithium-ion batteries, street-legal safety equipment, advanced technology like digital dashboards and Bluetooth connectivity, extensive customization options, and zero-emission operation."
    },
    {
      question: "Can I customize my Evolution NEV?",
      answer: "Yes! Customization options include paint colors, seat materials, wheel types, storage accessories, and technology upgrades like sound systems, touchscreens, and lighting packages."
    },
    {
      question: "What terrains can Evolution NEVs handle?",
      answer: "Standard models are ideal for paved roads and flat terrain. However, Evolution offers lifted models with off-road tires and enhanced suspension for rough terrain, hills, and outdoor environments."
    },
    {
      question: "Are Evolution NEVs reliable?",
      answer: "Evolution NEVs are recognized for their reliability and durability, featuring high-quality materials, advanced safety measures, and thorough quality control during manufacturing."
    },
    {
      question: "What kind of maintenance do Evolution NEVs require?",
      answer: "Maintenance is minimal compared to gas-powered vehicles. Key tasks include battery care, brake checks, regular cleaning, tire maintenance, and occasional software updates for digital controls."
    },
    {
      question: "Are Evolution NEVs environmentally friendly?",
      answer: "Yes—Evolution NEVs are zero-emissions vehicles that produce no exhaust pollution. They're a preferred choice in environmentally conscious communities, resorts, and urban areas."
    },
    {
      question: "What safety features do Evolution NEVs offer?",
      answer: "Safety features include seat belts, hydraulic disc brakes, DOT-approved windshields, LED lighting systems, rearview cameras, turn signals, mirrors, and VIN identification numbers."
    },
    {
      question: "Is there a warranty for Evolution NEVs?",
      answer: "Evolution NEVs come with comprehensive multi-year warranties covering the frame, batteries, electronics, and major components. Warranty terms vary by model and dealer location."
    },
    {
      question: "Can I transfer my Evolution NEV warranty to a new owner?",
      answer: "Evolution NEV warranties are typically non-transferable to maintain quality control and customer service standards. Contact your dealer for specific warranty policy details."
    },
    {
      question: "How do I contact Evolution NEV customer service?",
      answer: "Customer support is available via phone at 1-844-844-6638, email at info@evolutionnev.com, and through our website contact form. Support hours are Monday-Friday 8AM-8PM EST."
    },
    {
      question: "Are Evolution NEVs suitable for golfing?",
      answer: "Yes, Evolution offers both neighborhood street-legal models and golf course-ready versions. Golf models feature specialized accessories and course-appropriate specifications."
    },
    {
      question: "Do Evolution NEVs have modern technology inside?",
      answer: "Features like digital dashboards, Bluetooth connectivity, touchscreen controls, USB charging ports, and smartphone integration come standard on most models."
    },
    {
      question: "Are Evolution NEVs suitable for family use?",
      answer: "Absolutely—many models seat 4-6 passengers and offer comfort, safety, and convenience features ideal for family transportation needs in neighborhood environments."
    },
    {
      question: "Can I upgrade the battery?",
      answer: "Battery upgrades are available for extended range and enhanced performance. Contact your authorized dealer for compatible upgrade options and professional installation."
    },
    {
      question: "Are Evolution NEVs quiet during operation?",
      answer: "Yes, electric motors operate very quietly, making Evolution NEVs ideal for noise-sensitive environments like residential communities, resorts, and campuses."
    },
    {
      question: "Where can I buy Evolution NEVs?",
      answer: "Purchase through our network of authorized dealers across all 50 states or explore options online. Use our dealer locator to find the nearest certified dealer."
    },
    {
      question: "Are financing options available?",
      answer: "Many authorized dealers offer financing options with terms typically ranging from 12-60 months. Contact your local dealer for specific financing programs and rates."
    },
    {
      question: "Do Evolution NEVs have good resale value?",
      answer: "Evolution NEVs consistently maintain strong resale value in the market due to their quality construction, reliability, and growing demand for electric vehicles."
    },
    {
      question: "Can Evolution NEVs be driven at night?",
      answer: "Yes, all street-legal models come equipped with standard LED headlights, taillights, turn signals, and reflectors for safe nighttime operation."
    },
    {
      question: "How do I find the manufacturing year of my NEV?",
      answer: "The manufacturing year can be found using the vehicle identification number (VIN) located on the frame. Your dealer can help decode the VIN for specific information."
    },
    {
      question: "How do I obtain an owner's manual?",
      answer: "Owner's manuals are provided with new vehicles and are available for download from our website or by contacting customer service with your model and serial number."
    },
    {
      question: "What color options are available?",
      answer: "Evolution offers a wide selection of paint colors including standard and premium options. Custom colors may be available through special order programs."
    },
    {
      question: "What wheel and tire options do you offer?",
      answer: "Choose from various wheel styles including standard, premium, and off-road options. Tire choices include street, all-terrain, and specialized golf course tires."
    },
    {
      question: "Are there lifted/off-road Evolution NEV models?",
      answer: "Yes, Evolution offers lifted models with enhanced ground clearance, off-road tires, and reinforced suspension systems for rough terrain and outdoor adventures."
    },
    {
      question: "Can Evolution NEVs tow or haul cargo?",
      answer: "Certain models are equipped with towing capabilities and cargo space. Check specific model specifications for towing capacity and payload limits."
    },
    {
      question: "Are Evolution NEVs suitable for resort and campus use?",
      answer: "Definitely—their quiet operation, zero emissions, and versatility make them popular for resorts, campuses, events, businesses, and institutional use."
    },
    {
      question: "Do Evolution NEVs come with entertainment systems?",
      answer: "Standard Bluetooth audio systems and speakers are available on most models. Upgraded sound systems and entertainment packages are offered as options."
    },
    {
      question: "How do I install accessories?",
      answer: "Accessories should be professionally installed by authorized dealers to ensure proper fit, function, and warranty compliance. DIY installation may void warranties."
    },
    {
      question: "What are the main models available?",
      answer: "Evolution offers various model lines including Classic, Forester, Carrier, D6 MAX series, Ranger, and Turfman models, each designed for specific uses and passenger capacities."
    },
    {
      question: "How do I register my Evolution NEV?",
      answer: "Registration requirements vary by state and local jurisdiction. Your dealer can provide guidance on registration processes and requirements for your area."
    },
    {
      question: "Is roadside assistance included?",
      answer: "Roadside assistance availability varies by dealer and warranty package. Contact your local dealer or check your warranty terms for specific coverage details."
    },
    {
      question: "Can I buy spare parts for Evolution NEVs?",
      answer: "Genuine spare parts are available through authorized dealers and suppliers. Using genuine parts ensures compatibility, safety, and warranty compliance."
    },
    {
      question: "Are there any common maintenance issues with Evolution NEVs?",
      answer: "Evolution NEVs are generally very reliable. Common maintenance items include brake adjustments, battery maintenance, and software updates, all easily addressed by authorized dealers."
    },
    {
      question: "How do I troubleshoot electrical problems?",
      answer: "Basic troubleshooting guides are provided in your owner's manual. For complex electrical issues, contact an authorized dealer for professional diagnosis and repair."
    },
    {
      question: "What if I want to sell my Evolution NEV?",
      answer: "Evolution NEVs maintain strong resale value. Your dealer may offer trade-in programs, or you can sell privately. Maintain service records to maximize resale value."
    },
    {
      question: "Can Evolution NEVs be personalized with company branding?",
      answer: "Yes, many models can be customized for fleet use with company logos, colors, and branding. Contact dealers about commercial customization programs."
    },
    {
      question: "Are Evolution NEVs eligible for tax incentives?",
      answer: "Electric vehicles may qualify for federal, state, or local tax incentives and rebates. Check with your tax advisor and local authorities for current incentive programs."
    },
    {
      question: "Do Evolution NEVs come with GPS navigation?",
      answer: "Touchscreen GPS navigation systems are available on select models as standard or optional equipment. Smartphone integration also provides navigation capabilities."
    },
    {
      question: "Is insurance required for Evolution NEVs?",
      answer: "Insurance requirements vary by jurisdiction and intended use. Check with local authorities and insurance providers for specific requirements in your area."
    },
    {
      question: "Can I use my Evolution NEV in winter?",
      answer: "Yes, with proper maintenance and battery care, Evolution NEVs can operate in winter conditions. Cold weather may reduce range, so plan accordingly."
    },
    {
      question: "Are manuals available in other languages?",
      answer: "Contact customer service for information about multilingual manuals and support resources. Some documentation may be available in Spanish and other languages."
    },
    {
      question: "What is the warranty on the battery?",
      answer: "Battery warranties are typically multi-year coverage that varies by model and battery type. Lithium-ion batteries generally have longer warranty coverage than lead-acid."
    },
    {
      question: "What financing terms are offered?",
      answer: "Typical financing terms range from 12-60 months with competitive rates. Down payment requirements and terms vary by dealer, credit qualification, and loan amount."
    },
    {
      question: "Can I test drive an Evolution NEV?",
      answer: "Most authorized dealers offer test drives to help you experience the vehicle's performance, comfort, and features before purchasing. Contact your local dealer to schedule."
    },
    {
      question: "Where can I learn about new releases and updates?",
      answer: "Stay updated through our website news section, dealer communications, and social media channels for information about new models, features, and company updates."
    },
    {
      question: "What maintenance schedule should I follow?",
      answer: "A recommended maintenance schedule is provided in your owner's manual, typically including monthly inspections, seasonal service, and annual professional maintenance."
    }
  ];

  return (
    <>
      <SEOHead 
        title="Frequently Asked Questions - EVolution NEV"
        description="Comprehensive FAQ about Evolution Neighborhood Electric Vehicles including range, charging, maintenance, safety, customization, and dealer information."
        canonical="/faq"
        keywords="Evolution NEV FAQ, electric vehicle questions, neighborhood vehicle answers, NEV maintenance, NEV charging, street legal electric cars"
        structuredData={structuredData}
      />
      
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-ev-dark mb-4">Frequently Asked Questions</h1>
              <p className="text-xl text-gray-600">
                Get answers to common questions about Evolution Neighborhood Electric Vehicles, including performance, maintenance, safety, and purchasing information.
              </p>
            </div>

            <div className="mb-8">
              <div className="bg-ev-light p-6 rounded-lg mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Quick Navigation</h2>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <h3 className="font-semibold text-ev-green mb-2">Vehicle Basics</h3>
                    <ul className="space-y-1 text-gray-700">
                      <li>• What is an Evolution NEV?</li>
                      <li>• Street legal requirements</li>
                      <li>• Range and charging</li>
                      <li>• Safety features</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ev-green mb-2">Ownership</h3>
                    <ul className="space-y-1 text-gray-700">
                      <li>• Maintenance requirements</li>
                      <li>• Warranty coverage</li>
                      <li>• Registration process</li>
                      <li>• Insurance needs</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ev-green mb-2">Purchase & Support</h3>
                    <ul className="space-y-1 text-gray-700">
                      <li>• Where to buy</li>
                      <li>• Financing options</li>
                      <li>• Customization choices</li>
                      <li>• Customer service</li>
                    </ul>
                  </div>
                </div>
              </div>

              <Accordion type="single" collapsible className="w-full">
                {faqData.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left hover:text-ev-green">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            <div className="bg-ev-light p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-ev-dark mb-4">Still Have Questions?</h3>
              <p className="text-gray-700 mb-4">
                Can't find the answer you're looking for? Our customer service team is here to help.
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center">
                  <h4 className="font-semibold text-ev-dark mb-2">Phone Support</h4>
                  <p className="text-ev-green font-semibold">1-844-844-6638</p>
                  <p className="text-sm text-gray-600">Mon-Fri 8AM-8PM EST</p>
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-ev-dark mb-2">Email Support</h4>
                  <p className="text-ev-green font-semibold">info@evolutionnev.com</p>
                  <p className="text-sm text-gray-600">24/7 Response</p>
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-ev-dark mb-2">Find a Dealer</h4>
                  <a href="/dealerships" className="text-ev-green hover:text-ev-orange font-semibold">
                    Locate Dealers
                  </a>
                  <p className="text-sm text-gray-600">Nationwide Network</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}