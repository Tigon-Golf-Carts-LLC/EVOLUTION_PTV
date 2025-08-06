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
    // Initialize vehicles
    const vehicleData: Vehicle[] = [
      {
        id: "1",
        name: "EVolution Urban Cruiser",
        model: "Urban Cruiser",
        slug: "urban-cruiser",
        description: "Perfect for city commuting and neighborhood travel with advanced safety features.",
        price: 24999,
        range: 45,
        features: ["Eco-Friendly", "NEV Certified", "Safety Features"],
        imageUrl: "https://images.unsplash.com/photo-1617788138017-80ad40651399?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        category: "compact",
        isAvailable: true,
        isFeatured: true,
      },
      {
        id: "2", 
        name: "EVolution Sport Plus",
        model: "Sport Plus",
        slug: "sport-plus",
        description: "High-performance electric vehicle with premium features and extended range capabilities.",
        price: 34999,
        range: 65,
        features: ["Performance", "Premium", "Extended Range"],
        imageUrl: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        category: "sport",
        isAvailable: true,
        isFeatured: true,
      },
      {
        id: "3",
        name: "EVolution Family Pro",
        model: "Family Pro", 
        slug: "family-pro",
        description: "Spacious family-friendly electric vehicle with seating for up to 6 passengers and ample storage.",
        price: 29999,
        range: 55,
        features: ["Family", "6-Seater", "Storage"],
        imageUrl: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        category: "family",
        isAvailable: true,
        isFeatured: true,
      },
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
      { id: "46", name: "Virginia", abbreviation: "VA", slug: "virginia", description: "Old Dominion electric vehicle solutions with comprehensive Virginia coverage.", dealerCount: 8, emoji: "🏛️" },
      { id: "47", name: "Washington", abbreviation: "WA", slug: "washington", description: "Evergreen State electric vehicle leadership from Seattle to Spokane.", dealerCount: 9, emoji: "🌲" },
      { id: "48", name: "West Virginia", abbreviation: "WV", slug: "west-virginia", description: "Mountain State electric vehicle dealers serving West Virginia.", dealerCount: 3, emoji: "⛰️" },
      { id: "49", name: "Wisconsin", abbreviation: "WI", slug: "wisconsin", description: "Badger State electric vehicle solutions for Wisconsin communities.", dealerCount: 6, emoji: "🧀" },
      { id: "50", name: "Wyoming", abbreviation: "WY", slug: "wyoming", description: "Equality State electric vehicle dealers serving Wyoming's communities.", dealerCount: 2, emoji: "🦬" },
    ];

    stateData.forEach(state => this.states.set(state.id, state));

    // Initialize sample dealerships
    const dealershipData: Dealership[] = [
      {
        id: "1",
        name: "EVolution California Central",
        address: "123 Electric Ave",
        city: "Los Angeles",
        state: "California",
        zipCode: "90210",
        phone: "(555) 123-4567",
        email: "losangeles@evolutionnev.com",
        latitude: "34.0522",
        longitude: "-118.2437",
      },
      {
        id: "2",
        name: "EVolution Texas Motors",
        address: "456 Green Street",
        city: "Houston",
        state: "Texas",
        zipCode: "77001",
        phone: "(555) 234-5678",
        email: "houston@evolutionnev.com",
        latitude: "29.7604",
        longitude: "-95.3698",
      },
      {
        id: "3",
        name: "EVolution Florida Electric",
        address: "789 Solar Blvd",
        city: "Miami",
        state: "Florida",
        zipCode: "33101",
        phone: "(555) 345-6789",
        email: "miami@evolutionnev.com",
        latitude: "25.7617",
        longitude: "-80.1918",
      },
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
    const vehicle: Vehicle = { ...insertVehicle, id };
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
    const dealership: Dealership = { ...insertDealership, id };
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
    const state: State = { ...insertState, id };
    this.states.set(id, state);
    return state;
  }
}

export const storage = new MemStorage();
