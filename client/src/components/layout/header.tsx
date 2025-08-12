import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { 
  NavigationMenu, 
  NavigationMenuContent, 
  NavigationMenuItem, 
  NavigationMenuLink, 
  NavigationMenuList, 
  NavigationMenuTrigger 
} from "@/components/ui/navigation-menu";
import { Menu, ChevronDown, Car, MapPin, Phone } from "lucide-react";
const evolutionLogo = "/attached_assets/EVOLUTIONMSV_1755000830377.png?v=" + Date.now();

export function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location === path;

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/">
              <div className="flex items-center">
                <img 
                  src={evolutionLogo} 
                  alt="EVOLUTION MSV - Medium Speed Vehicles" 
                  className="h-12 w-auto mr-3"
                />
                <div className="text-2xl font-bold text-ev-green">
                  EVOLUTION MSV
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <NavigationMenu>
              <NavigationMenuList className="flex items-center space-x-8">
                <NavigationMenuItem>
                  <Link href="/">
                    <NavigationMenuLink 
                      className={`text-ev-green hover:text-ev-green px-3 py-2 text-sm font-medium transition-colors ${
                        isActive('/') ? 'text-ev-green' : ''
                      }`}
                    >
                      Home
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-ev-green hover:text-ev-green px-3 py-2 text-sm font-medium">
                    Inventory
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-40 p-2">
                      <Link href="/inventory">
                        <NavigationMenuLink className="block px-3 py-2 text-sm text-ev-green hover:bg-ev-light rounded">
                          All Vehicles
                        </NavigationMenuLink>
                      </Link>
                      <Link href="/inventory?category=2-seater">
                        <NavigationMenuLink className="block px-3 py-2 text-sm text-ev-green hover:bg-ev-light rounded">
                          2 Seater
                        </NavigationMenuLink>
                      </Link>
                      <Link href="/inventory?category=4-seater">
                        <NavigationMenuLink className="block px-3 py-2 text-sm text-ev-green hover:bg-ev-light rounded">
                          4 Seater
                        </NavigationMenuLink>
                      </Link>
                      <Link href="/inventory?category=6-seater">
                        <NavigationMenuLink className="block px-3 py-2 text-sm text-ev-green hover:bg-ev-light rounded">
                          6 Seater
                        </NavigationMenuLink>
                      </Link>
                      <Link href="/inventory?category=8-seater">
                        <NavigationMenuLink className="block px-3 py-2 text-sm text-ev-green hover:bg-ev-light rounded">
                          8 Seater
                        </NavigationMenuLink>
                      </Link>
                      <Link href="/inventory?category=4x4-awd">
                        <NavigationMenuLink className="block px-3 py-2 text-sm text-ev-green hover:bg-ev-light rounded">
                          4X4 AWD
                        </NavigationMenuLink>
                      </Link>
                      <Link href="/inventory?category=utility">
                        <NavigationMenuLink className="block px-3 py-2 text-sm text-ev-green hover:bg-ev-light rounded">
                          Utility Vehicles
                        </NavigationMenuLink>
                      </Link>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/dealerships">
                    <NavigationMenuLink 
                      className={`text-ev-green hover:text-ev-green px-3 py-2 text-sm font-medium transition-colors ${
                        isActive('/dealerships') ? 'text-ev-green' : ''
                      }`}
                    >
                      Dealers
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/financing">
                    <NavigationMenuLink 
                      className={`text-ev-green hover:text-ev-green px-3 py-2 text-sm font-medium transition-colors ${
                        isActive('/financing') ? 'text-ev-green' : ''
                      }`}
                    >
                      Financing
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-ev-green hover:text-ev-green px-3 py-2 text-sm font-medium">
                    Locations
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-56 p-2">
                      <Link href="/usa">
                        <NavigationMenuLink className="block px-3 py-2 text-sm text-ev-green hover:bg-ev-light rounded">
                          🇺🇸 Nationwide Coverage
                        </NavigationMenuLink>
                      </Link>
                      <Link href="/states">
                        <NavigationMenuLink className="block px-3 py-2 text-sm text-ev-green hover:bg-ev-light rounded">
                          📍 Browse by State
                        </NavigationMenuLink>
                      </Link>
                      <div className="border-t border-gray-200 my-2"></div>
                      <div className="px-3 py-1 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                        Popular States
                      </div>
                      <Link href="/state/california">
                        <NavigationMenuLink className="block px-3 py-2 text-sm text-ev-green hover:bg-ev-light rounded">
                          California
                        </NavigationMenuLink>
                      </Link>
                      <Link href="/state/florida">
                        <NavigationMenuLink className="block px-3 py-2 text-sm text-ev-green hover:bg-ev-light rounded">
                          Florida
                        </NavigationMenuLink>
                      </Link>
                      <Link href="/state/texas">
                        <NavigationMenuLink className="block px-3 py-2 text-sm text-ev-green hover:bg-ev-light rounded">
                          Texas
                        </NavigationMenuLink>
                      </Link>
                      <Link href="/state/new-york">
                        <NavigationMenuLink className="block px-3 py-2 text-sm text-ev-green hover:bg-ev-light rounded">
                          New York
                        </NavigationMenuLink>
                      </Link>
                      <Link href="/state/georgia">
                        <NavigationMenuLink className="block px-3 py-2 text-sm text-ev-green hover:bg-ev-light rounded">
                          Georgia
                        </NavigationMenuLink>
                      </Link>
                      <Link href="/state/arizona">
                        <NavigationMenuLink className="block px-3 py-2 text-sm text-ev-green hover:bg-ev-light rounded">
                          Arizona
                        </NavigationMenuLink>
                      </Link>
                      <div className="border-t border-gray-200 my-2"></div>
                      <Link href="/dealerships">
                        <NavigationMenuLink className="block px-3 py-2 text-sm text-ev-orange hover:bg-orange-50 rounded font-medium">
                          🏪 Find Local Dealers
                        </NavigationMenuLink>
                      </Link>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/contact">
                    <Button className="btn-standard bg-white text-ev-green hover:text-ev-orange border border-ev-green">
                      <Phone className="w-4 h-4 mr-2" />
                      Contact
                    </Button>
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex items-center mb-6 pt-4">
                  <img 
                    src={evolutionLogo} 
                    alt="EVOLUTION MSV" 
                    className="h-10 w-auto mr-3"
                  />
                  <div className="text-xl font-bold text-ev-green">
                    EVOLUTION MSV
                  </div>
                </div>
                <div className="flex flex-col space-y-4">
                  <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                    <div className="block px-3 py-2 text-base font-medium text-ev-green hover:text-ev-green">
                      Home
                    </div>
                  </Link>
                  <Link href="/inventory" onClick={() => setMobileMenuOpen(false)}>
                    <div className="block px-3 py-2 text-base font-medium text-ev-green hover:text-ev-green">
                      Inventory
                    </div>
                  </Link>
                  <Link href="/dealerships" onClick={() => setMobileMenuOpen(false)}>
                    <div className="block px-3 py-2 text-base font-medium text-ev-green hover:text-ev-green">
                      Dealers
                    </div>
                  </Link>
                  <Link href="/financing" onClick={() => setMobileMenuOpen(false)}>
                    <div className="block px-3 py-2 text-base font-medium text-ev-green hover:text-ev-green">
                      Financing
                    </div>
                  </Link>
                  <Link href="/usa" onClick={() => setMobileMenuOpen(false)}>
                    <div className="block px-3 py-2 text-base font-medium text-ev-green hover:text-ev-green">
                      Locations
                    </div>
                  </Link>
                  <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="bg-white text-ev-green hover:text-ev-orange border border-ev-green w-full mt-4">
                      Contact
                    </Button>
                  </Link>
                  <div className="text-center mt-3">
                    <a 
                      href="tel:+1-844-844-6638" 
                      className="text-ev-green hover:text-green-700 font-medium text-lg"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      📞 1-844-844-6638
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
}
