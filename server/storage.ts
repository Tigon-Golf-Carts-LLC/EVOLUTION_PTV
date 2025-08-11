import { type Vehicle, type InsertVehicle, type Dealership, type InsertDealership, type State, type InsertState } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Vehicles
  getVehicles(): Promise<Vehicle[]>;
  getVehicle(id: string): Promise<Vehicle | undefined>;
  getVehicleBySlug(slug: string): Promise<Vehicle | undefined>;
  getFeaturedVehicles(): Promise<Vehicle[]>;
  createVehicle(vehicle: InsertVehicle): Promise<Vehicle>;
  
  // Dealerships
  getDealerships(): Promise<Dealership[]>;
  getDealership(id: string): Promise<Dealership | undefined>;
  getDealershipsByState(state: string): Promise<Dealership[]>;
  createDealership(dealership: InsertDealership): Promise<Dealership>;
  
  // States
  getStates(): Promise<State[]>;
  getState(id: string): Promise<State | undefined>;
  getStateBySlug(slug: string): Promise<State | undefined>;
  createState(state: InsertState): Promise<State>;
}

export class MemStorage implements IStorage {
  private vehicles: Map<string, Vehicle>;
  private dealerships: Map<string, Dealership>;
  private states: Map<string, State>;

  constructor() {
    this.vehicles = new Map();
    this.dealerships = new Map();
    this.states = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize vehicles with real EVolution data
    const vehicleData: Vehicle[] = [
      // CLASSIC Series
      {
        id: "1",
        name: "EVOLUTION® CLASSIC 2 PLUS",
        model: "CLASSIC 2 PLUS",
        slug: "evolution-classic-2-plus",
        description: "Discover the EVOLUTION® CLASSIC 2 PLUS lineup and its unique features. Premium electric vehicle with advanced technology and safety features.",
        price: 6695,
        range: "25-30 miles",
        features: ["48V Lithium Battery", "9-inch Touchscreen", "Street Legal", "4-Wheel Hydraulic Brakes"],
        imageUrl: "/src/assets/vehicles/EVOLUTION CLASSIC 2 PLUS.jpg",
        category: "2-seater",
        series: "CLASSIC",
        externalUrl: "https://tigongolfcarts.com/evolution/classic/2-plus/",
        isAvailable: true,
        isFeatured: true,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "6.3kW AC Motor",
            controller: "400A Evolution AC Controller", 
            topSpeed: "25 mph",
            charger: "25A charger"
          },
          dimensions: {
            length: "103 inches",
            width: "55 inches", 
            height: "74 inches",
            chassis: "powder coated steel"
          },
          features: {
            touchscreen: "9-inch Bluetooth",
            brakes: "4-wheel hydraulic brakes",
            suspension: "Independent with four arms",
            windshield: "Clear foldable, DOT certified",
            seating: "Luxury 2-tone seats",
            lights: "LED headlights",
            assembly: "Dealership based",
            warranty: "8-year warranty"
          },
          capacity: {
            passengers: "2",
            groundClearance: "6 inches"
          }
        }
      },
      {
        id: "2",
        name: "EVOLUTION® CLASSIC 2 PRO",
        model: "CLASSIC 2 PRO", 
        slug: "evolution-classic-2-pro",
        description: "Discover the EVOLUTION® CLASSIC 2 PRO lineup and its unique features. Enhanced performance with professional-grade components.",
        price: 6995,
        range: "30-35 miles",
        features: ["Enhanced Performance", "Professional Grade", "Premium Features", "Advanced Safety"],
        imageUrl: "/src/assets/vehicles/EVOLUTION CLASSIC 2 PRO.jpg",
        category: "2-seater",
        series: "CLASSIC",
        externalUrl: "https://tigongolfcarts.com/evolution/classic/2-pro/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "103 inches",
            width: "55 inches",
            height: "74 inches"
          },
          features: {
            brakes: "4-wheel hydraulic disc brakes",
            seating: "Premium leather seats",
            lights: "LED lighting package",
            warranty: "8-year warranty"
          },
          capacity: {
            passengers: "2"
          }
        }
      },
      {
        id: "3",
        name: "EVOLUTION® CLASSIC 4 PLUS",
        model: "CLASSIC 4 PLUS",
        slug: "evolution-classic-4-plus", 
        description: "Discover the EVOLUTION® CLASSIC 4 PLUS lineup and its unique features. Four-passenger comfort with premium amenities.",
        price: 6995,
        range: "25-30 miles",
        features: ["4-Passenger Seating", "Premium Comfort", "Advanced Features", "Family Friendly"],
        imageUrl: "/src/assets/vehicles/EVOLUTION CLASSIC 4 PLUS.jpg",
        category: "4-seater",
        series: "CLASSIC",
        externalUrl: "https://tigongolfcarts.com/evolution/classic/4-plus/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "6.3kW AC Motor", 
            controller: "400A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "118 inches",
            width: "55 inches",
            height: "74 inches"
          },
          features: {
            brakes: "4-wheel hydraulic brakes",
            seating: "4-passenger luxury seating",
            lights: "LED headlights and taillights",
            warranty: "8-year warranty"
          },
          capacity: {
            passengers: "4"
          }
        }
      },
      {
        id: "4",
        name: "EVOLUTION® CLASSIC 4 PRO",
        model: "CLASSIC 4 PRO",
        slug: "evolution-classic-4-pro",
        description: "Discover the EVOLUTION® CLASSIC 4 PRO lineup and its unique features. Professional-grade four-passenger electric vehicle.",
        price: 6995,
        range: "30-35 miles", 
        features: ["Professional Grade", "4-Passenger", "Enhanced Performance", "Premium Features"],
        imageUrl: "/src/assets/vehicles/EVOLUTION CLASSIC 4 PRO.jpg",
        category: "4-seater",
        series: "CLASSIC",
        externalUrl: "https://tigongolfcarts.com/evolution/classic/4-pro/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "118 inches",
            width: "55 inches", 
            height: "74 inches"
          },
          features: {
            brakes: "4-wheel hydraulic disc brakes",
            seating: "4-passenger premium seating",
            lights: "LED lighting package",
            warranty: "8-year warranty"
          },
          capacity: {
            passengers: "4"
          }
        }
      },
      // D5 MAVERICK Series
      {
        id: "5",
        name: "EVOLUTION® D5 MAVERICK 2+2",
        model: "D5 MAVERICK 2+2",
        slug: "evolution-d5-maverick-22",
        description: "Discover the EVOLUTION® D5 MAVERICK 2+2 lineup and its unique features. Flexible seating with rugged capabilities.",
        price: 7995,
        range: "30-45 miles",
        features: ["Flexible Seating", "All-Terrain", "Rugged Design", "Versatile Use"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D5 MAVERICK 2+2.jpg",
        category: "4-seater",
        series: "MAVERICK",
        externalUrl: "https://tigongolfcarts.com/evolution/d5-maverick/2-plus-2/",
        isAvailable: true,
        isFeatured: true,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "6.3kW AC Motor",
            controller: "400A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "118 inches",
            width: "55 inches",
            height: "83 inches"
          },
          features: {
            brakes: "Hydraulic disc brakes",
            seating: "2+2 flexible seating",
            lights: "LED headlights & taillights",
            warranty: "2-year limited warranty"
          },
          capacity: {
            passengers: "4",
            payload: "1,000 lbs",
            cargoSpace: "Rear storage compartment",
            groundClearance: "6 inches"
          }
        }
      },
      {
        id: "6", 
        name: "EVOLUTION® D5 MAVERICK 4",
        model: "D5 MAVERICK 4",
        slug: "evolution-d5-maverick-4",
        description: "Discover the EVOLUTION® D5 MAVERICK 4 lineup and its unique features. Four-passenger all-terrain capability.",
        price: 8995,
        range: "30-45 miles",
        features: ["4-Passenger", "All-Terrain Tires", "Rugged Performance", "Premium Design"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D5 MAVERICK 4.jpg",
        category: "4-seater",
        series: "MAVERICK",
        externalUrl: "https://tigongolfcarts.com/evolution/d5-maverick/4/",
        isAvailable: true,
        isFeatured: true,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "6.3kW AC Motor",
            controller: "400A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "118 inches",
            width: "55 inches",
            height: "83 inches"
          },
          features: {
            touchscreen: "9-inch multi-functional touchscreen",
            brakes: "Hydraulic disc brakes",
            seating: "4 passengers with two-tone luxury seats",
            lights: "LED lighting",
            warranty: "2-year limited warranty"
          },
          capacity: {
            passengers: "4",
            payload: "1,000 lbs",
            cargoSpace: "Rear storage trunk",
            groundClearance: "6 inches"
          }
        }
      },
      // CARRIER Series
      {
        id: "7",
        name: "EVOLUTION® CARRIER 6 PLUS",
        model: "CARRIER 6 PLUS",
        slug: "evolution-carrier-6-plus",
        description: "Discover the EVOLUTION® CARRIER 6 PLUS lineup and its unique features. Six-passenger capacity with premium features.",
        price: 9595,
        range: "25-35 miles",
        features: ["6-Passenger", "Premium Features", "Extended Capacity", "Comfort Focused"],
        imageUrl: "/src/assets/vehicles/EVOLUTION CARRIER 6 PLUS.jpg",
        category: "6-seater",
        series: "CARRIER",
        externalUrl: "https://tigongolfcarts.com/evolution/carrier/6-plus/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "6.3kW AC Motor",
            controller: "400A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "143 inches",
            width: "55 inches",
            height: "74 inches"
          },
          features: {
            brakes: "4-wheel hydraulic brakes",
            seating: "6-passenger premium seating",
            lights: "LED lighting package",
            warranty: "8-year warranty"
          },
          capacity: {
            passengers: "6"
          }
        }
      },
      {
        id: "8",
        name: "EVOLUTION® CARRIER 8 PLUS", 
        model: "CARRIER 8 PLUS",
        slug: "evolution-carrier-8-plus",
        description: "Discover the EVOLUTION® CARRIER 8 PLUS lineup and its unique features. Maximum passenger capacity with comfort.",
        price: 13995,
        range: "25-30 miles",
        features: ["8-Passenger", "Maximum Capacity", "Group Transport", "Premium Comfort"],
        imageUrl: "/src/assets/vehicles/EVOLUTION CARRIER 8 PLUS.jpg",
        category: "8-seater",
        series: "CARRIER",
        externalUrl: "https://tigongolfcarts.com/evolution/carrier/8-plus/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "6.3kW AC Motor",
            controller: "400A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "163 inches",
            width: "55 inches",
            height: "74 inches"
          },
          features: {
            brakes: "4-wheel hydraulic brakes",
            seating: "8-passenger premium seating", 
            lights: "LED lighting package",
            warranty: "8-year warranty"
          },
          capacity: {
            passengers: "8"
          }
        }
      },
      // Additional MAVERICK Models
      {
        id: "9",
        name: "EVOLUTION® D5 MAVERICK 2+2 PLUS",
        model: "D5 MAVERICK 2+2 PLUS",
        slug: "evolution-d5-maverick-22-plus",
        description: "Discover the EVOLUTION® D5 MAVERICK 2+2 PLUS lineup and its unique features. Enhanced flexible seating with premium upgrades.",
        price: 8995,
        range: "30-45 miles",
        features: ["Premium Features", "Enhanced Seating", "All-Terrain Plus", "Advanced Safety"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D5 MAVERICK 2+2 PLUS.jpg",
        category: "4-seater",
        series: "MAVERICK",
        externalUrl: "https://tigongolfcarts.com/evolution/d5-maverick/2-plus-2-plus/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "118 inches",
            width: "55 inches",
            height: "83 inches"
          },
          features: {
            brakes: "Premium hydraulic disc brakes",
            seating: "2+2 premium flexible seating",
            lights: "LED lighting package",
            warranty: "3-year limited warranty"
          },
          capacity: {
            passengers: "4",
            payload: "1,200 lbs",
            cargoSpace: "Enhanced cargo compartment"
          }
        }
      },
      {
        id: "10",
        name: "EVOLUTION® D5 MAVERICK 4 PLUS",
        model: "D5 MAVERICK 4 PLUS",
        slug: "evolution-d5-maverick-4-plus",
        description: "Discover the EVOLUTION® D5 MAVERICK 4 PLUS lineup and its unique features. Premium four-passenger all-terrain vehicle.",
        price: 9995,
        range: "30-45 miles",
        features: ["4-Passenger", "Premium Package", "All-Terrain Plus", "Enhanced Performance"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D5 MAVERICK 4 PLUS.jpg",
        category: "4-seater",
        series: "MAVERICK",
        externalUrl: "https://tigongolfcarts.com/evolution/d5-maverick/4-plus/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "118 inches",
            width: "55 inches",
            height: "83 inches"
          },
          features: {
            brakes: "Premium hydraulic disc brakes",
            seating: "4-passenger premium seating",
            lights: "LED lighting package",
            warranty: "3-year limited warranty"
          },
          capacity: {
            passengers: "4",
            payload: "1,200 lbs"
          }
        }
      },
      {
        id: "11",
        name: "EVOLUTION® D5 MAVERICK 6",
        model: "D5 MAVERICK 6",
        slug: "evolution-d5-maverick-6",
        description: "Discover the EVOLUTION® D5 MAVERICK 6 lineup and its unique features. Six-passenger utility vehicle for larger groups.",
        price: 10995,
        range: "25-35 miles",
        features: ["6-Passenger", "Extended Capacity", "All-Terrain", "Group Transport"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D5 MAVERICK 6.jpg",
        category: "6-seater",
        series: "MAVERICK",
        externalUrl: "https://tigongolfcarts.com/evolution/d5-maverick/6/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "6.3kW AC Motor",
            controller: "400A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "143 inches",
            width: "55 inches",
            height: "83 inches"
          },
          features: {
            brakes: "Hydraulic disc brakes",
            seating: "6-passenger utility seating",
            lights: "LED lighting",
            warranty: "2-year limited warranty"
          },
          capacity: {
            passengers: "6",
            payload: "1,500 lbs"
          }
        }
      },
      // D-MAX Series
      {
        id: "12",
        name: "EVOLUTION® D6 MAX GT4",
        model: "D6 MAX GT4",
        slug: "evolution-d-max-gt4",
        description: "Discover the EVOLUTION® D-MAX GT4 lineup and its unique features. Performance-oriented four-passenger utility vehicle.",
        price: 13595,
        range: "30-40 miles",
        features: ["Performance Design", "4-Passenger", "GT Package", "Enhanced Power"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D-MAX GT4.jpg",
        category: "4-seater",
        series: "D-MAX",
        externalUrl: "https://tigongolfcarts.com/evolution/d-max/gt4/",
        isAvailable: true,
        isFeatured: true,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "9kW AC Motor",
            controller: "600A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "120 inches",
            width: "58 inches",
            height: "80 inches"
          },
          features: {
            brakes: "Performance hydraulic disc brakes",
            seating: "4-passenger GT seating",
            lights: "Premium LED lighting",
            warranty: "3-year limited warranty"
          },
          capacity: {
            passengers: "4",
            payload: "1,300 lbs"
          }
        }
      },
      {
        id: "13",
        name: "EVOLUTION® FORESTER 4 PLUS",
        model: "FORESTER 4 PLUS",
        slug: "evolution-forester-4-plus",
        description: "Discover the EVOLUTION® FORESTER 4 PLUS lineup and its unique features. Premium four-passenger forestry and outdoor vehicle.",
        price: 6995,
        range: "35-50 miles",
        features: ["Outdoor Design", "4-Passenger", "All-Terrain", "Forestry Package"],
        imageUrl: "/src/assets/vehicles/EVOLUTION FORESTER 4 PLUS.jpg",
        category: "4-seater",
        series: "FORESTER",
        externalUrl: "https://tigongolfcarts.com/evolution/forester/4-plus/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "125 inches",
            width: "60 inches",
            height: "85 inches"
          },
          features: {
            brakes: "Heavy-duty hydraulic disc brakes",
            seating: "4-passenger outdoor seating",
            lights: "LED off-road lighting",
            warranty: "3-year limited warranty"
          },
          capacity: {
            passengers: "4",
            payload: "1,400 lbs",
            groundClearance: "8 inches"
          }
        }
      },

      {
        id: "16",
        name: "EVOLUTION® D5 MAVERICK 4+2 PLUS",
        model: "D5 MAVERICK 4+2 PLUS",
        slug: "evolution-d5-maverick-42-plus",
        description: "Discover the EVOLUTION® D5 MAVERICK 4+2 PLUS lineup and its unique features. Six-passenger flexible seating configuration.",
        price: 11995,
        range: "25-35 miles",
        features: ["4+2 Seating", "Flexible Configuration", "Plus Package", "Enhanced Features"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D5 MAVERICK 4+2 PLUS.jpg",
        category: "6-seater",
        series: "MAVERICK",
        externalUrl: "https://tigongolfcarts.com/evolution/d5-maverick/4-plus-2-plus/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "140 inches",
            width: "55 inches",
            height: "83 inches"
          },
          features: {
            brakes: "Hydraulic disc brakes",
            seating: "4+2 flexible seating",
            lights: "LED lighting package",
            warranty: "3-year limited warranty"
          },
          capacity: {
            passengers: "6",
            payload: "1,400 lbs"
          }
        }
      },
      {
        id: "17",
        name: "EVOLUTION® D5 MAVERICK 6 PLUS",
        model: "D5 MAVERICK 6 PLUS", 
        slug: "evolution-d5-maverick-6-plus",
        description: "Discover the EVOLUTION® D5 MAVERICK 6 PLUS lineup and its unique features. Premium six-passenger utility vehicle.",
        price: 11995,
        range: "25-35 miles",
        features: ["6-Passenger", "Plus Package", "Premium Features", "Enhanced Comfort"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D5 MAVERICK 6 PLUS.jpg",
        category: "6-seater",
        series: "MAVERICK",
        externalUrl: "https://tigongolfcarts.com/evolution/d5-maverick/6-plus/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "143 inches",
            width: "55 inches",
            height: "83 inches"
          },
          features: {
            brakes: "Premium hydraulic disc brakes",
            seating: "6-passenger premium seating",
            lights: "LED lighting package",
            warranty: "3-year limited warranty"
          },
          capacity: {
            passengers: "6",
            payload: "1,500 lbs"
          }
        }
      },
      // RANGER Series
      {
        id: "18",
        name: "EVOLUTION® D5 RANGER 2+2",
        model: "D5 RANGER 2+2",
        slug: "evolution-d5-ranger-22",
        description: "Discover the EVOLUTION® D5 RANGER 2+2 lineup and its unique features. Ranger series with flexible 2+2 seating.",
        price: 7695,
        range: "30-45 miles",
        features: ["2+2 Seating", "Ranger Design", "Versatile Use", "All-Terrain"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D5 RANGER 2+2.jpg",
        category: "4-seater",
        series: "RANGER",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "118 inches",
            width: "55 inches",
            height: "83 inches"
          },
          features: {
            brakes: "Hydraulic disc brakes",
            seating: "2+2 ranger seating",
            lights: "LED lighting",
            warranty: "2-year limited warranty"
          },
          capacity: {
            passengers: "4",
            payload: "1,200 lbs"
          }
        }
      },
      {
        id: "19",
        name: "EVOLUTION® D5 RANGER 2+2 PLUS",
        model: "D5 RANGER 2+2 PLUS",
        slug: "evolution-d5-ranger-22-plus",
        description: "Discover the EVOLUTION® D5 RANGER 2+2 PLUS lineup and its unique features. Enhanced ranger with premium features.",
        price: 8695,
        range: "30-45 miles",
        features: ["2+2 Plus Seating", "Enhanced Ranger", "Premium Features", "All-Terrain Plus"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D5 RANGER 2+2 PLUS.jpg",
        category: "4-seater",
        series: "RANGER",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "118 inches",
            width: "55 inches",
            height: "83 inches"
          },
          features: {
            brakes: "Premium hydraulic disc brakes",
            seating: "2+2 premium ranger seating",
            lights: "LED lighting package",
            warranty: "3-year limited warranty"
          },
          capacity: {
            passengers: "4",
            payload: "1,200 lbs"
          }
        }
      },
      {
        id: "20",
        name: "EVOLUTION® D5 RANGER 4",
        model: "D5 RANGER 4",
        slug: "evolution-d5-ranger-4",
        description: "Discover the EVOLUTION® D5 RANGER 4 lineup and its unique features. Four-passenger ranger utility vehicle.",
        price: 8695,
        range: "30-45 miles",
        features: ["4-Passenger", "Ranger Design", "Utility Performance", "All-Terrain"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D5 RANGER 4.jpg",
        category: "4-seater",
        series: "RANGER",
        externalUrl: "https://tigongolfcarts.com/evolution/d5-ranger/4/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "118 inches",
            width: "55 inches",
            height: "83 inches"
          },
          features: {
            brakes: "Hydraulic disc brakes",
            seating: "4-passenger ranger seating",
            lights: "LED lighting",
            warranty: "2-year limited warranty"
          },
          capacity: {
            passengers: "4",
            payload: "1,200 lbs"
          }
        }
      },
      {
        id: "21",
        name: "EVOLUTION® FORESTER 6 PLUS",
        model: "FORESTER 6 PLUS",
        slug: "evolution-forester-6-plus",
        description: "Discover the EVOLUTION® FORESTER 6 PLUS lineup and its unique features. Premium six-passenger forestry vehicle.",
        price: 9995,
        range: "30-45 miles",
        features: ["6-Passenger", "Forestry Design", "Plus Package", "Outdoor Ready"],
        imageUrl: "/src/assets/vehicles/EVOLUTION FORESTER 6 PLUS.jpg",
        category: "6-seater",
        series: "FORESTER",
        externalUrl: "https://tigongolfcarts.com/evolution/forester/6-plus/",
        isAvailable: true,
        isFeatured: true,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "150 inches",
            width: "60 inches",
            height: "85 inches"
          },
          features: {
            brakes: "Heavy-duty hydraulic disc brakes",
            seating: "6-passenger forestry seating",
            lights: "LED off-road lighting",
            warranty: "3-year limited warranty"
          },
          capacity: {
            passengers: "6",
            payload: "1,600 lbs",
            groundClearance: "8 inches"
          }
        }
      },
      // TURFMAN Series
      {
        id: "22",
        name: "EVOLUTION® TURFMAN 200",
        model: "TURFMAN 200",
        slug: "evolution-turfman-200",
        description: "Discover the EVOLUTION® TURFMAN 200 lineup and its unique features. Compact turf maintenance vehicle.",
        price: 6795,
        range: "20-30 miles",
        features: ["Compact Design", "Turf Friendly", "Maintenance Ready", "Utility Focus"],
        imageUrl: "/src/assets/vehicles/EVOLUTION TURFMAN 200.jpg",
        category: "utility",
        series: "TURFMAN",
        externalUrl: "https://tigongolfcarts.com/evolution/turfman/200/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "5kW AC Motor",
            controller: "350A Evolution AC Controller",
            topSpeed: "15 mph"
          },
          dimensions: {
            length: "95 inches",
            width: "50 inches",
            height: "75 inches"
          },
          features: {
            brakes: "Hydraulic disc brakes",
            seating: "Single operator seat",
            lights: "LED work lighting",
            warranty: "2-year limited warranty"
          },
          capacity: {
            passengers: "1",
            payload: "800 lbs"
          }
        }
      },
      {
        id: "23",
        name: "EVOLUTION® TURFMAN 800",
        model: "TURFMAN 800",
        slug: "evolution-turfman-800",
        description: "Discover the EVOLUTION® TURFMAN 800 lineup and its unique features. Heavy-duty turf maintenance vehicle.",
        price: 9995,
        range: "25-35 miles",
        features: ["Heavy-Duty", "Extended Range", "Professional Grade", "Turf Care"],
        imageUrl: "/src/assets/vehicles/EVOLUTION TURFMAN 800.jpg",
        category: "utility",
        series: "TURFMAN",
        externalUrl: "https://tigongolfcarts.com/evolution/turfman/800/",
        isAvailable: true,
        isFeatured: true,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "20 mph"
          },
          dimensions: {
            length: "110 inches",
            width: "55 inches",
            height: "78 inches"
          },
          features: {
            brakes: "Heavy-duty hydraulic disc brakes",
            seating: "Professional operator seat",
            lights: "LED work lighting package",
            warranty: "3-year limited warranty"
          },
          capacity: {
            passengers: "1",
            payload: "1,200 lbs"
          }
        }
      },
      {
        id: "24",
        name: "EVOLUTION® TURFMAN 1000",
        model: "TURFMAN 1000",
        slug: "evolution-turfman-1000",
        description: "Discover the EVOLUTION® TURFMAN 1000 lineup and its unique features. Maximum capacity turf maintenance vehicle.",
        price: 9995,
        range: "25-35 miles",
        features: ["Maximum Capacity", "Professional Grade", "Heavy-Duty Design", "Commercial Ready"],
        imageUrl: "/src/assets/vehicles/EVOLUTION TURFMAN 1000.jpg",
        category: "utility",
        series: "TURFMAN",
        externalUrl: "https://tigongolfcarts.com/evolution/turfman/1000/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "20 mph"
          },
          dimensions: {
            length: "115 inches",
            width: "58 inches",
            height: "78 inches"
          },
          features: {
            brakes: "Heavy-duty hydraulic disc brakes",
            seating: "Commercial operator seat",
            lights: "LED commercial lighting",
            warranty: "3-year commercial warranty"
          },
          capacity: {
            passengers: "1",
            payload: "1,500 lbs"
          }
        }
      },
      // D3 Series
      {
        id: "14",
        name: "EVOLUTION® D3 STANDARD",
        model: "D3 STANDARD",
        slug: "evolution-d3-standard",
        description: "Discover the EVOLUTION® D3 STANDARD lineup and its unique features. Standard two-passenger vehicle with reliable performance.",
        price: 14995,
        range: "25-35 miles",
        features: ["Standard Package", "Reliable Performance", "2-Passenger", "All-Purpose"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D3 STANDARD.png",
        category: "2-seater",
        series: "D3",
        externalUrl: "https://tigongolfcarts.com/evolution/d3/standard/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "115 inches",
            width: "55 inches",
            height: "78 inches"
          },
          features: {
            brakes: "Hydraulic disc brakes",
            seating: "Standard utility seating",
            lights: "LED lighting",
            warranty: "2-year limited warranty"
          },
          capacity: {
            passengers: "2",
            payload: "1,000 lbs"
          }
        }
      },
      {
        id: "15",
        name: "EVOLUTION® D3 LIFTED",
        model: "D3 LIFTED",
        slug: "evolution-d3-lifted",
        description: "Discover the EVOLUTION® D3 LIFTED lineup and its unique features. Lifted two-passenger vehicle for enhanced ground clearance.",
        price: 17995,
        range: "25-35 miles",
        features: ["Lifted Design", "Enhanced Clearance", "Off-Road Capability", "2-Passenger"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D3 LIFTED.png",
        category: "2-seater",
        series: "D3",
        externalUrl: "https://tigongolfcarts.com/evolution/d3/lifted/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "115 inches",
            width: "55 inches",
            height: "83 inches"
          },
          features: {
            brakes: "Heavy-duty hydraulic disc brakes",
            seating: "Lifted utility seating",
            lights: "LED off-road lighting",
            warranty: "2-year limited warranty"
          },
          capacity: {
            passengers: "2",
            payload: "1,000 lbs",
            groundClearance: "10 inches"
          }
        }
      },
      // Missing RANGER Models
      {
        id: "25",
        name: "EVOLUTION® D5 RANGER 4 PLUS",
        model: "D5 RANGER 4 PLUS",
        slug: "evolution-d5-ranger-4-plus",
        description: "Discover the EVOLUTION® D5 RANGER 4 PLUS lineup and its unique features. Premium four-passenger ranger vehicle.",
        price: 9595,
        range: "30-45 miles",
        features: ["4-Passenger", "Plus Package", "Ranger Design", "Premium Features"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D5 RANGER 4 PLUS.jpg",
        category: "4-seater",
        series: "RANGER",
        externalUrl: "https://tigongolfcarts.com/evolution/d5-ranger/4-plus/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "118 inches",
            width: "55 inches",
            height: "83 inches"
          },
          features: {
            brakes: "Premium hydraulic disc brakes",
            seating: "4-passenger premium ranger seating",
            lights: "LED lighting package",
            warranty: "3-year limited warranty"
          },
          capacity: {
            passengers: "4",
            payload: "1,200 lbs"
          }
        }
      },
      {
        id: "26",
        name: "EVOLUTION® D5 RANGER 4+2 PLUS",
        model: "D5 RANGER 4+2 PLUS",
        slug: "evolution-d5-ranger-42-plus",
        description: "Discover the EVOLUTION® D5 RANGER 4+2 PLUS lineup and its unique features. Six-passenger ranger with flexible seating.",
        price: 11595,
        range: "25-35 miles",
        features: ["4+2 Seating", "Flexible Configuration", "Ranger Plus", "Enhanced Features"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D5 RANGER 4 + 2 PLUS (9).jpg",
        category: "6-seater",
        series: "RANGER",
        externalUrl: "https://tigongolfcarts.com/evolution/d5-ranger/4-plus-2-plus/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "140 inches",
            width: "55 inches",
            height: "83 inches"
          },
          features: {
            brakes: "Premium hydraulic disc brakes",
            seating: "4+2 flexible ranger seating",
            lights: "LED lighting package",
            warranty: "3-year limited warranty"
          },
          capacity: {
            passengers: "6",
            payload: "1,400 lbs"
          }
        }
      },
      {
        id: "27",
        name: "EVOLUTION® D5 RANGER 6",
        model: "D5 RANGER 6",
        slug: "evolution-d5-ranger-6",
        description: "Discover the EVOLUTION® D5 RANGER 6 lineup and its unique features. Six-passenger ranger utility vehicle.",
        price: 10595,
        range: "25-35 miles",
        features: ["6-Passenger", "Ranger Design", "Extended Capacity", "Utility Performance"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D5 RANGER 6.jpg",
        category: "6-seater",
        series: "RANGER",
        externalUrl: "https://tigongolfcarts.com/evolution/d5-ranger/6/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "143 inches",
            width: "55 inches",
            height: "83 inches"
          },
          features: {
            brakes: "Hydraulic disc brakes",
            seating: "6-passenger ranger seating",
            lights: "LED lighting",
            warranty: "2-year limited warranty"
          },
          capacity: {
            passengers: "6",
            payload: "1,500 lbs"
          }
        }
      },
      {
        id: "28",
        name: "EVOLUTION® D5 RANGER 6 PLUS",
        model: "D5 RANGER 6 PLUS",
        slug: "evolution-d5-ranger-6-plus",
        description: "Discover the EVOLUTION® D5 RANGER 6 PLUS lineup and its unique features. Premium six-passenger ranger vehicle.",
        price: 11595,
        range: "25-35 miles",
        features: ["6-Passenger", "Plus Package", "Premium Ranger", "Enhanced Comfort"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D5 RANGER 6 PLUS.jpg",
        category: "6-seater",
        series: "RANGER",
        externalUrl: "https://tigongolfcarts.com/evolution/d5-ranger/6-plus/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "143 inches",
            width: "55 inches",
            height: "83 inches"
          },
          features: {
            brakes: "Premium hydraulic disc brakes",
            seating: "6-passenger premium ranger seating",
            lights: "LED lighting package",
            warranty: "3-year limited warranty"
          },
          capacity: {
            passengers: "6",
            payload: "1,500 lbs"
          }
        }
      },
      // D6 MAX Series
      {
        id: "29",
        name: "EVOLUTION® D6 MAX GT6",
        model: "D6 MAX GT6",
        slug: "evolution-d6-max-gt6",
        description: "Discover the EVOLUTION® D6 MAX GT6 lineup and its unique features. High-performance six-passenger utility vehicle.",
        price: 15595,
        range: "25-35 miles",
        features: ["GT Performance", "6-Passenger", "Max Series", "Premium Power"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D-MAX GT6.jpg",
        category: "6-seater",
        series: "D6-MAX",
        externalUrl: "https://tigongolfcarts.com/evolution/d-max/gt6/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "10kW AC Motor",
            controller: "700A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "145 inches",
            width: "60 inches",
            height: "80 inches"
          },
          features: {
            brakes: "Performance hydraulic disc brakes",
            seating: "6-passenger GT performance seating",
            lights: "Premium LED lighting package",
            warranty: "3-year limited warranty"
          },
          capacity: {
            passengers: "6",
            payload: "1,500 lbs"
          }
        }
      },
      {
        id: "30",
        name: "EVOLUTION® D6 MAX XT4",
        model: "D6 MAX XT4",
        slug: "evolution-d6-max-xt4",
        description: "Discover the EVOLUTION® D6 MAX XT4 lineup and its unique features. Extreme terrain four-passenger vehicle.",
        price: 15595,
        range: "25-35 miles",
        features: ["Extreme Terrain", "4-Passenger", "Max Series", "Off-Road Performance"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D-MAX XT4.jpg",
        category: "4x4-awd",
        series: "D6-MAX",
        externalUrl: "https://tigongolfcarts.com/evolution/d-max/xt4/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "10kW AC Motor",
            controller: "700A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "120 inches",
            width: "62 inches",
            height: "85 inches"
          },
          features: {
            brakes: "Heavy-duty hydraulic disc brakes",
            seating: "4-passenger extreme terrain seating",
            lights: "LED off-road lighting package",
            warranty: "3-year limited warranty"
          },
          capacity: {
            passengers: "4",
            payload: "1,300 lbs",
            groundClearance: "10 inches"
          }
        }
      },
      {
        id: "31",
        name: "EVOLUTION® D6 MAX XT6",
        model: "D6 MAX XT6",
        slug: "evolution-d6-max-xt6",
        description: "Discover the EVOLUTION® D6 MAX XT6 lineup and its unique features. Extreme terrain six-passenger vehicle.",
        price: 17595,
        range: "25-35 miles",
        features: ["Extreme Terrain", "6-Passenger", "Max Series", "Maximum Off-Road"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D-MAX XT6.jpg",
        category: "4x4-awd",
        series: "D6-MAX",
        externalUrl: "https://tigongolfcarts.com/evolution/d-max/xt6/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "10kW AC Motor",
            controller: "700A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "145 inches",
            width: "62 inches",
            height: "85 inches"
          },
          features: {
            brakes: "Heavy-duty hydraulic disc brakes",
            seating: "6-passenger extreme terrain seating",
            lights: "LED off-road lighting package",
            warranty: "3-year limited warranty"
          },
          capacity: {
            passengers: "6",
            payload: "1,500 lbs",
            groundClearance: "10 inches"
          }
        }
      },
      // Duplicate XT4 for 4-seater category (also appears in 4x4-awd)
      {
        id: "32",
        name: "EVOLUTION® D6 MAX XT4",
        model: "D6 MAX XT4",
        slug: "evolution-d6-max-xt4-4seater",
        description: "Discover the EVOLUTION® D6 MAX XT4 lineup and its unique features. Extreme terrain four-passenger vehicle.",
        price: 15595,
        range: "25-35 miles",
        features: ["Extreme Terrain", "4-Passenger", "Max Series", "Off-Road Performance"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D-MAX XT4.jpg",
        category: "4-seater",
        series: "D6-MAX",
        externalUrl: "https://tigongolfcarts.com/evolution/d-max/xt4/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "10kW AC Motor",
            controller: "700A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "120 inches",
            width: "62 inches",
            height: "85 inches"
          },
          features: {
            brakes: "Heavy-duty hydraulic disc brakes",
            seating: "4-passenger extreme terrain seating",
            lights: "LED off-road lighting package",
            warranty: "3-year limited warranty"
          },
          capacity: {
            passengers: "4",
            payload: "1,300 lbs",
            groundClearance: "10 inches"
          }
        }
      },
      // Duplicate XT6 for 6-seater category (also appears in 4x4-awd)
      {
        id: "33",
        name: "EVOLUTION® D6 MAX XT6",
        model: "D6 MAX XT6",
        slug: "evolution-d6-max-xt6-6seater",
        description: "Discover the EVOLUTION® D6 MAX XT6 lineup and its unique features. Extreme terrain six-passenger vehicle.",
        price: 17595,
        range: "25-35 miles",
        features: ["Extreme Terrain", "6-Passenger", "Max Series", "Maximum Off-Road"],
        imageUrl: "/src/assets/vehicles/EVOLUTION D-MAX XT6.jpg",
        category: "6-seater",
        series: "D6-MAX",
        externalUrl: "https://tigongolfcarts.com/evolution/d-max/xt6/",
        isAvailable: true,
        isFeatured: false,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "10kW AC Motor",
            controller: "700A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "145 inches",
            width: "62 inches",
            height: "85 inches"
          },
          features: {
            brakes: "Heavy-duty hydraulic disc brakes",
            seating: "6-passenger extreme terrain seating",
            lights: "LED off-road lighting package",
            warranty: "3-year limited warranty"
          },
          capacity: {
            passengers: "6",
            payload: "1,500 lbs",
            groundClearance: "10 inches"
          }
        }
      }
    ];

    vehicleData.forEach(vehicle => this.vehicles.set(vehicle.id, vehicle));

    // Initialize US states
    const stateData: State[] = [
      { id: "1", name: "Alabama", abbreviation: "AL", slug: "alabama", description: "Electric vehicles available throughout Alabama with authorized dealers in major cities.", dealerCount: 5, emoji: "🏛️" },
      { id: "2", name: "Alaska", abbreviation: "AK", slug: "alaska", description: "EVolution electric vehicles serving Alaska's unique transportation needs.", dealerCount: 2, emoji: "🏔️" },
      { id: "3", name: "Arizona", abbreviation: "AZ", slug: "arizona", description: "Arizona's leading electric vehicle dealer network with comprehensive service.", dealerCount: 8, emoji: "🌵" },
      { id: "4", name: "Arkansas", abbreviation: "AR", slug: "arkansas", description: "Sustainable transportation solutions for Arkansas communities.", dealerCount: 4, emoji: "💎" },
      { id: "5", name: "California", abbreviation: "CA", slug: "california", description: "California's premier electric vehicle destination with extensive dealer network.", dealerCount: 24, emoji: "🌟" },
      { id: "6", name: "Colorado", abbreviation: "CO", slug: "colorado", description: "High-altitude electric vehicle solutions for Colorado's diverse terrain.", dealerCount: 7, emoji: "🏔️" },
      { id: "7", name: "Connecticut", abbreviation: "CT", slug: "connecticut", description: "New England's electric vehicle headquarters serving Connecticut residents.", dealerCount: 6, emoji: "🍂" },
      { id: "8", name: "Delaware", abbreviation: "DE", slug: "delaware", description: "Compact state, comprehensive electric vehicle coverage in Delaware.", dealerCount: 2, emoji: "💙" },
      { id: "9", name: "Florida", abbreviation: "FL", slug: "florida", description: "Florida's extensive electric vehicle network from Miami to Jacksonville.", dealerCount: 15, emoji: "🌴" },
      { id: "10", name: "Georgia", abbreviation: "GA", slug: "georgia", description: "Peach State electric vehicle solutions with statewide dealer support.", dealerCount: 9, emoji: "🍑" },
      { id: "11", name: "Hawaii", abbreviation: "HI", slug: "hawaii", description: "Island paradise electric vehicle solutions for sustainable transportation.", dealerCount: 3, emoji: "🌺" },
      { id: "12", name: "Idaho", abbreviation: "ID", slug: "idaho", description: "Electric vehicles for Idaho's rural and urban communities.", dealerCount: 3, emoji: "🥔" },
      { id: "13", name: "Illinois", abbreviation: "IL", slug: "illinois", description: "Midwest electric vehicle leadership serving Illinois from Chicago to Springfield.", dealerCount: 9, emoji: "🌾" },
      { id: "14", name: "Indiana", abbreviation: "IN", slug: "indiana", description: "Hoosier State electric vehicle solutions with comprehensive dealer network.", dealerCount: 6, emoji: "🏎️" },
      { id: "15", name: "Iowa", abbreviation: "IA", slug: "iowa", description: "Iowa's electric vehicle revolution with sustainable transportation options.", dealerCount: 4, emoji: "🌽" },
      { id: "16", name: "Kansas", abbreviation: "KS", slug: "kansas", description: "Sunflower State electric vehicle dealers serving Kansas communities.", dealerCount: 4, emoji: "🌻" },
      { id: "17", name: "Kentucky", abbreviation: "KY", slug: "kentucky", description: "Bluegrass State electric vehicle solutions with statewide coverage.", dealerCount: 5, emoji: "🐴" },
      { id: "18", name: "Louisiana", abbreviation: "LA", slug: "louisiana", description: "Louisiana's electric vehicle network from New Orleans to Shreveport.", dealerCount: 6, emoji: "🎷" },
      { id: "19", name: "Maine", abbreviation: "ME", slug: "maine", description: "Pine Tree State electric vehicle solutions for Maine's communities.", dealerCount: 3, emoji: "🦞" },
      { id: "20", name: "Maryland", abbreviation: "MD", slug: "maryland", description: "Old Line State electric vehicle dealers serving Maryland residents.", dealerCount: 7, emoji: "🦀" },
      { id: "21", name: "Massachusetts", abbreviation: "MA", slug: "massachusetts", description: "Bay State electric vehicle leadership with comprehensive dealer network.", dealerCount: 8, emoji: "🎓" },
      { id: "22", name: "Michigan", abbreviation: "MI", slug: "michigan", description: "Great Lakes State electric vehicle innovation with statewide dealers.", dealerCount: 10, emoji: "🚗" },
      { id: "23", name: "Minnesota", abbreviation: "MN", slug: "minnesota", description: "Land of 10,000 Lakes electric vehicle solutions for Minnesota.", dealerCount: 7, emoji: "❄️" },
      { id: "24", name: "Mississippi", abbreviation: "MS", slug: "mississippi", description: "Magnolia State electric vehicle dealers serving Mississippi communities.", dealerCount: 4, emoji: "🌸" },
      { id: "25", name: "Missouri", abbreviation: "MO", slug: "missouri", description: "Show-Me State electric vehicle solutions with comprehensive coverage.", dealerCount: 6, emoji: "🎯" },
      { id: "26", name: "Montana", abbreviation: "MT", slug: "montana", description: "Big Sky Country electric vehicle solutions for Montana's vast landscapes.", dealerCount: 3, emoji: "🦬" },
      { id: "27", name: "Nebraska", abbreviation: "NE", slug: "nebraska", description: "Cornhusker State electric vehicle dealers serving Nebraska communities.", dealerCount: 3, emoji: "🌽" },
      { id: "28", name: "Nevada", abbreviation: "NV", slug: "nevada", description: "Silver State electric vehicle solutions from Las Vegas to Reno.", dealerCount: 5, emoji: "🎰" },
      { id: "29", name: "New Hampshire", abbreviation: "NH", slug: "new-hampshire", description: "Live Free or Die state electric vehicle solutions for New Hampshire.", dealerCount: 3, emoji: "🏔️" },
      { id: "30", name: "New Jersey", abbreviation: "NJ", slug: "new-jersey", description: "Garden State electric vehicle network serving New Jersey residents.", dealerCount: 9, emoji: "🏖️" },
      { id: "31", name: "New Mexico", abbreviation: "NM", slug: "new-mexico", description: "Land of Enchantment electric vehicle solutions for New Mexico.", dealerCount: 4, emoji: "🌶️" },
      { id: "32", name: "New York", abbreviation: "NY", slug: "new-york", description: "Empire State electric vehicle leadership from NYC to Buffalo.", dealerCount: 12, emoji: "🏙️" },
      { id: "33", name: "North Carolina", abbreviation: "NC", slug: "north-carolina", description: "Tar Heel State electric vehicle solutions with statewide dealer network.", dealerCount: 8, emoji: "🌙" },
      { id: "34", name: "North Dakota", abbreviation: "ND", slug: "north-dakota", description: "Peace Garden State electric vehicle dealers serving North Dakota.", dealerCount: 2, emoji: "🌻" },
      { id: "35", name: "Ohio", abbreviation: "OH", slug: "ohio", description: "Buckeye State electric vehicle solutions serving Ohio's diverse communities.", dealerCount: 10, emoji: "🌰" },
      { id: "36", name: "Oklahoma", abbreviation: "OK", slug: "oklahoma", description: "Sooner State electric vehicle dealers with comprehensive Oklahoma coverage.", dealerCount: 5, emoji: "🛢️" },
      { id: "37", name: "Oregon", abbreviation: "OR", slug: "oregon", description: "Pacific Northwest electric vehicle solutions for Oregon's communities.", dealerCount: 6, emoji: "🌲" },
      { id: "38", name: "Pennsylvania", abbreviation: "PA", slug: "pennsylvania", description: "Keystone State electric vehicle network from Philadelphia to Pittsburgh.", dealerCount: 11, emoji: "🔔" },
      { id: "39", name: "Rhode Island", abbreviation: "RI", slug: "rhode-island", description: "Ocean State electric vehicle solutions for Rhode Island residents.", dealerCount: 2, emoji: "⚓" },
      { id: "40", name: "South Carolina", abbreviation: "SC", slug: "south-carolina", description: "Palmetto State electric vehicle dealers serving South Carolina.", dealerCount: 6, emoji: "🌴" },
      { id: "41", name: "South Dakota", abbreviation: "SD", slug: "south-dakota", description: "Mount Rushmore State electric vehicle solutions for South Dakota.", dealerCount: 2, emoji: "🗻" },
      { id: "42", name: "Tennessee", abbreviation: "TN", slug: "tennessee", description: "Volunteer State electric vehicle dealers from Memphis to Nashville.", dealerCount: 7, emoji: "🎵" },
      { id: "43", name: "Texas", abbreviation: "TX", slug: "texas", description: "Lone Star State electric vehicle leadership with extensive dealer network.", dealerCount: 18, emoji: "⭐" },
      { id: "44", name: "Utah", abbreviation: "UT", slug: "utah", description: "Beehive State electric vehicle solutions for Utah's unique terrain.", dealerCount: 5, emoji: "🏔️" },
      { id: "45", name: "Vermont", abbreviation: "VT", slug: "vermont", description: "Green Mountain State electric vehicle dealers serving Vermont communities.", dealerCount: 2, emoji: "🍁" },
      { id: "46", name: "Virginia", abbreviation: "VA", slug: "virginia", description: "Old Dominion electric vehicle solutions with comprehensive Virginia coverage.", dealerCount: 0, emoji: "🏛️" },
      { id: "47", name: "Washington", abbreviation: "WA", slug: "washington", description: "Evergreen State electric vehicle leadership from Seattle to Spokane.", dealerCount: 9, emoji: "🌲" },
      { id: "48", name: "West Virginia", abbreviation: "WV", slug: "west-virginia", description: "Mountain State electric vehicle dealers serving West Virginia.", dealerCount: 3, emoji: "⛰️" },
      { id: "49", name: "Wisconsin", abbreviation: "WI", slug: "wisconsin", description: "Badger State electric vehicle solutions for Wisconsin communities.", dealerCount: 6, emoji: "🧀" },
      { id: "50", name: "Wyoming", abbreviation: "WY", slug: "wyoming", description: "Equality State electric vehicle dealers serving Wyoming's communities.", dealerCount: 2, emoji: "🦬" },
    ];

    stateData.forEach(state => this.states.set(state.id, state));

    // Initialize dealerships with real data from Evolution network
    const dealershipData: Dealership[] = [
      {
        id: "1",
        name: "TIGON National",
        address: "1712 PA-940",
        city: "Pocono Pines",
        state: "Pennsylvania",
        zipCode: "18350",
        phone: "1-844-844-6638",
        email: "info@evolutionnev.com",
        membershipId: "TIGON-001",
        latitude: "41.1156",
        longitude: "-75.4274",
      },
      {
        id: "2",
        name: "Dover, DE",
        address: "Evolution Dealer Network",
        city: "Dover",
        state: "Delaware",
        zipCode: "19901",
        phone: "1-844-844-6638",
        email: "dover@evolutionnev.com",
        membershipId: "DOV-002",
        latitude: "39.1573",
        longitude: "-75.5277",
      },
      {
        id: "3",
        name: "Pocono, PA",
        address: "1712 PA-940",
        city: "Pocono Pines",
        state: "Pennsylvania",
        zipCode: "18350",
        phone: "1-844-844-6638",
        email: "pocono@evolutionnev.com",
        latitude: "41.1156",
        longitude: "-75.4274",
      },
      {
        id: "4",
        name: "Ocean View, NJ",
        address: "Evolution Dealer Network",
        city: "Ocean View",
        state: "New Jersey",
        zipCode: "08230",
        phone: "1-844-844-6638",
        email: "oceanview@evolutionnev.com",
        latitude: "39.2001",
        longitude: "-74.6718",
      },
      {
        id: "5",
        name: "Hatfield, PA",
        address: "Evolution Dealer Network",
        city: "Hatfield",
        state: "Pennsylvania",
        zipCode: "19440",
        phone: "1-844-844-6638",
        email: "hatfield@evolutionnev.com",
        latitude: "40.2737",
        longitude: "-75.2968",
      },

      {
        id: "7",
        name: "Raleigh, NC",
        address: "Evolution Dealer Network",
        city: "Raleigh",
        state: "North Carolina",
        zipCode: "27601",
        phone: "1-844-844-6638",
        email: "raleigh@evolutionnev.com",
        latitude: "35.7796",
        longitude: "-78.6382",
      },
      {
        id: "12",
        name: "Lecanto, FL",
        address: "Evolution Dealer Network",
        city: "Lecanto",
        state: "Florida",
        zipCode: "34461",
        phone: "1-844-844-6638",
        email: "lecanto@evolutionnev.com",
        latitude: "28.8589",
        longitude: "-82.4923",
      },
      {
        id: "14",
        name: "Ocean County Golf Carts, NJ",
        address: "Evolution Dealer Network",
        city: "Toms River",
        state: "New Jersey",
        zipCode: "08753",
        phone: "1-844-844-6638",
        email: "oceancounty@evolutionnev.com",
        latitude: "39.9537",
        longitude: "-74.1979",
      },
      {
        id: "15",
        name: "Atlantic County Golf Carts, NJ",
        address: "Evolution Dealer Network",
        city: "Atlantic City",
        state: "New Jersey",
        zipCode: "08401",
        phone: "1-844-844-6638",
        email: "atlantic@evolutionnev.com",
        latitude: "39.3643",
        longitude: "-74.4229",
      },
      {
        id: "16",
        name: "Montgomery County Golf Carts, PA",
        address: "Evolution Dealer Network",
        city: "Norristown",
        state: "Pennsylvania",
        zipCode: "19401",
        phone: "1-844-844-6638",
        email: "montgomery@evolutionnev.com",
        latitude: "40.1217",
        longitude: "-75.3399",
      },
      {
        id: "17",
        name: "Lackawanna County Golf Carts, PA",
        address: "Evolution Dealer Network",
        city: "Scranton",
        state: "Pennsylvania",
        zipCode: "18503",
        phone: "1-844-844-6638",
        email: "lackawanna@evolutionnev.com",
        latitude: "41.4090",
        longitude: "-75.6624",
      },
      {
        id: "18",
        name: "TriState Golf Cars",
        address: "Evolution Dealer Network",
        city: "Philadelphia",
        state: "Pennsylvania",
        zipCode: "19101",
        phone: "1-844-844-6638",
        email: "tristate@evolutionnev.com",
        latitude: "39.9526",
        longitude: "-75.1652",
      }
    ];

    dealershipData.forEach(dealership => this.dealerships.set(dealership.id, dealership));
  }

  // Vehicle methods
  async getVehicles(): Promise<Vehicle[]> {
    return Array.from(this.vehicles.values());
  }

  async getVehicle(id: string): Promise<Vehicle | undefined> {
    return this.vehicles.get(id);
  }

  async getVehicleBySlug(slug: string): Promise<Vehicle | undefined> {
    return Array.from(this.vehicles.values()).find(vehicle => vehicle.slug === slug);
  }

  async getFeaturedVehicles(): Promise<Vehicle[]> {
    return Array.from(this.vehicles.values()).filter(vehicle => vehicle.isFeatured);
  }

  async createVehicle(insertVehicle: InsertVehicle): Promise<Vehicle> {
    const id = randomUUID();
    const vehicle: Vehicle = { 
      ...insertVehicle, 
      id,
      features: Array.isArray(insertVehicle.features) ? insertVehicle.features : (insertVehicle.features ? [insertVehicle.features] : []),
      specifications: insertVehicle.specifications || {
        power: { battery: "", motor: "", controller: "", topSpeed: "", charger: "" },
        dimensions: { length: "", width: "", height: "", chassis: "" },
        features: { brakes: "", seating: "", lights: "", warranty: "", touchscreen: "", suspension: "", windshield: "", assembly: "" },
        capacity: { passengers: "", payload: "", cargoSpace: "", groundClearance: "" }
      }
    };
    this.vehicles.set(id, vehicle);
    return vehicle;
  }

  // Dealership methods
  async getDealerships(): Promise<Dealership[]> {
    return Array.from(this.dealerships.values());
  }

  async getDealership(id: string): Promise<Dealership | undefined> {
    return this.dealerships.get(id);
  }

  async getDealershipsByState(state: string): Promise<Dealership[]> {
    return Array.from(this.dealerships.values()).filter(dealership => 
      dealership.state.toLowerCase() === state.toLowerCase()
    );
  }

  async createDealership(insertDealership: InsertDealership): Promise<Dealership> {
    const id = randomUUID();
    const dealership: Dealership = { 
      ...insertDealership, 
      id,
      zipCode: null,
      latitude: null,
      longitude: null
    };
    this.dealerships.set(id, dealership);
    return dealership;
  }

  // State methods
  async getStates(): Promise<State[]> {
    return Array.from(this.states.values());
  }

  async getState(id: string): Promise<State | undefined> {
    return this.states.get(id);
  }

  async getStateBySlug(slug: string): Promise<State | undefined> {
    return Array.from(this.states.values()).find(state => state.slug === slug);
  }

  async createState(insertState: InsertState): Promise<State> {
    const id = randomUUID();
    const state: State = { 
      ...insertState, 
      id,
      dealerCount: insertState.dealerCount || 0
    };
    this.states.set(id, state);
    return state;
  }
}

export const storage = new MemStorage();
