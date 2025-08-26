import { Link } from "wouter";
import { Car, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
const evolutionLogo = "/attached_assets/EVOLUTIONMSV_1755000830377.png?v=" + Date.now();

export function Footer() {
  return (
    <footer className="bg-ev-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-ev-orange flex items-center">
              <img 
                src={evolutionLogo} 
                alt="EVOLUTION PTV" 
                className="h-8 w-auto mr-3"
              />
              EVOLUTION PTV
            </h3>
            <p className="text-gray-300 mb-4">
              Leading provider of premium EVOLUTION personal transportation vehicles for sustainable urban mobility across the United States.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-ev-orange transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-ev-orange transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-ev-orange transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-ev-orange transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/inventory">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">Vehicle Inventory</div>
                </Link>
              </li>
              <li>
                <Link href="/dealerships">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">Find Dealers</div>
                </Link>
              </li>
              <li>
                <Link href="/add-dealership">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">Add Your Dealership</div>
                </Link>
              </li>
              <li>
                <Link href="/financing">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">Financing Options</div>
                </Link>
              </li>
              <li>
                <Link href="/faq">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">FAQ</div>
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-ev-orange transition-colors">Service & Support</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-ev-orange transition-colors">About EVOLUTION PTV</a>
              </li>
              <li>
                <Link href="/contact">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">Contact Us</div>
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Vehicles */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Popular Vehicles</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/inventory/evolution-d-max-gt4">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">D6 MAX GT4</div>
                </Link>
              </li>
              <li>
                <Link href="/inventory/evolution-d6-max-gt6">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">D6 MAX GT6</div>
                </Link>
              </li>
              <li>
                <Link href="/inventory/evolution-d6-max-xt4">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">D6 MAX XT4</div>
                </Link>
              </li>
              <li>
                <Link href="/inventory/evolution-d6-max-xt6">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">D6 MAX XT6</div>
                </Link>
              </li>
              <li>
                <Link href="/inventory?search=d6%20max">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">All D6 MAX Models</div>
                </Link>
              </li>
              <li>
                <Link href="/inventory">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">View All Vehicles</div>
                </Link>
              </li>
            </ul>
          </div>

          {/* Content Policies */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Content Policies</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/publishing-policy">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">Publishing Policy</div>
                </Link>
              </li>
              <li>
                <Link href="/feedback-policy">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">Feedback Policy</div>
                </Link>
              </li>
              <li>
                <Link href="/corrections-policy">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">Corrections Policy</div>
                </Link>
              </li>
            </ul>
          </div>

          {/* Work Policies & Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Work Policies</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/diversity-policy">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">Diversity Policy</div>
                </Link>
              </li>
              <li>
                <Link href="/ethics-policy">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">Ethics Policy</div>
                </Link>
              </li>
              <li>
                <Link href="/staffing-report">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">Staffing Report</div>
                </Link>
              </li>
            </ul>
            
            <div className="mt-6">
              <h5 className="text-sm font-semibold mb-2 text-ev-orange">Contact</h5>
              <div className="text-gray-300 text-sm flex items-center mb-1">
                <Phone className="w-3 h-3 mr-2" />
                1-844-844-6638
              </div>
              <div className="text-gray-300 text-sm flex items-center">
                <Mail className="w-3 h-3 mr-2" />
                info@evolutionptv.com
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-300">
            <div className="mb-4 md:mb-0">
              <p>&copy; 2024 EVOLUTION Personal Transportation Vehicles. All rights reserved.</p>
              <p className="text-sm">Authorized dealer for premium personal transportation vehicles nationwide. EPA and DOT certified PTV vehicles.</p>
            </div>
            <div className="flex flex-wrap gap-4 text-sm">
              <Link href="/privacy-policy">
                <div className="text-gray-300 hover:text-ev-orange transition-colors">Privacy</div>
              </Link>
              <Link href="/terms-of-service">
                <div className="text-gray-300 hover:text-ev-orange transition-colors">Terms</div>
              </Link>
              <a href="#" className="text-gray-300 hover:text-ev-orange transition-colors">Warranty</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
