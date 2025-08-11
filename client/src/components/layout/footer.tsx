import { Link } from "wouter";
import { Car, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import evolutionLogo from "@assets/EVOLUTIONNEV_1754933377350.png";

export function Footer() {
  return (
    <footer className="bg-ev-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-ev-orange flex items-center">
              <img 
                src={evolutionLogo} 
                alt="EVolution NEV" 
                className="h-8 w-auto mr-3"
              />
              EVolution NEV
            </h3>
            <p className="text-gray-300 mb-4">
              Leading provider of premium EVolution neighborhood electric vehicles for sustainable urban mobility across the United States.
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
                <a href="#" className="text-gray-300 hover:text-ev-orange transition-colors">Financing Options</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-ev-orange transition-colors">Service & Support</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-ev-orange transition-colors">About EVolution NEV</a>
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
                <Link href="/vehicle/evolution-d6-max-gt4">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">D6 MAX GT4</div>
                </Link>
              </li>
              <li>
                <Link href="/vehicle/evolution-d6-max-gt6">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">D6 MAX GT6</div>
                </Link>
              </li>
              <li>
                <Link href="/vehicle/evolution-d6-max-xt4">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">D6 MAX XT4</div>
                </Link>
              </li>
              <li>
                <Link href="/vehicle/evolution-d6-max-xt6">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">D6 MAX XT6</div>
                </Link>
              </li>
              <li>
                <Link href="/inventory?category=d6-max">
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

          {/* Contact & Legal */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact & Legal</h4>
            <ul className="space-y-2">
              <li className="text-gray-300 flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                1-844-844-6638
              </li>
              <li className="text-gray-300 flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                info@evolutionnev.com
              </li>
              <li>
                <Link href="/privacy-policy">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">Privacy Policy</div>
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service">
                  <div className="text-gray-300 hover:text-ev-orange transition-colors">Terms of Service</div>
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-ev-orange transition-colors">Warranty Info</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2024 EVolution Neighborhood Electric Vehicles. All rights reserved.</p>
          <p className="mt-2 text-sm">Authorized dealer for premium electric vehicles nationwide. EPA and DOT certified LSV vehicles.</p>
        </div>
      </div>
    </footer>
  );
}
