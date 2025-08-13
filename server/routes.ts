import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { sendContactEmail, sendVehicleInquiryEmail, sendDealershipApplicationEmail } from "./email";

export async function registerRoutes(app: Express): Promise<Server> {
  // Vehicles
  app.get("/api/vehicles", async (req, res) => {
    try {
      const vehicles = await storage.getVehicles();
      res.json(vehicles);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch vehicles" });
    }
  });

  app.get("/api/vehicles/featured", async (req, res) => {
    try {
      const vehicles = await storage.getFeaturedVehicles();
      res.json(vehicles);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch featured vehicles" });
    }
  });

  app.get("/api/vehicles/:slug", async (req, res) => {
    try {
      const vehicle = await storage.getVehicleBySlug(req.params.slug);
      if (!vehicle) {
        return res.status(404).json({ error: "Vehicle not found" });
      }
      res.json(vehicle);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch vehicle" });
    }
  });

  // Dealerships
  app.get("/api/dealerships", async (req, res) => {
    try {
      const dealerships = await storage.getDealerships();
      res.json(dealerships);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch dealerships" });
    }
  });

  app.get("/api/dealerships/state/:state", async (req, res) => {
    try {
      const dealerships = await storage.getDealershipsByState(req.params.state);
      res.json(dealerships);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch dealerships for state" });
    }
  });

  app.post("/api/dealerships", async (req, res) => {
    try {
      const dealershipData = req.body;
      const newDealership = await storage.createDealership(dealershipData);
      res.status(201).json(newDealership);
    } catch (error) {
      res.status(500).json({ error: "Failed to create dealership" });
    }
  });

  // States
  app.get("/api/states", async (req, res) => {
    try {
      const states = await storage.getStates();
      res.json(states);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch states" });
    }
  });

  app.get("/api/states/:slug", async (req, res) => {
    try {
      const state = await storage.getStateBySlug(req.params.slug);
      if (!state) {
        return res.status(404).json({ error: "State not found" });
      }
      res.json(state);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch state" });
    }
  });

  // Email endpoints
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, phone, message, subject } = req.body;
      
      if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email, and message are required" });
      }

      const emailSent = await sendContactEmail({
        name,
        email,
        phone,
        message,
        subject
      });

      if (emailSent) {
        res.json({ success: true, message: "Email sent successfully" });
      } else {
        res.status(500).json({ error: "Failed to send email" });
      }
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(500).json({ error: "Failed to process contact form" });
    }
  });

  app.post("/api/vehicle-inquiry", async (req, res) => {
    try {
      const { name, email, phone, message, vehicleName, vehiclePrice } = req.body;
      
      if (!name || !email || !message || !vehicleName) {
        return res.status(400).json({ error: "Name, email, message, and vehicle name are required" });
      }

      const emailSent = await sendVehicleInquiryEmail({
        name,
        email,
        phone,
        message,
        vehicleName,
        vehiclePrice: vehiclePrice || "N/A"
      });

      if (emailSent) {
        res.json({ success: true, message: "Vehicle inquiry sent successfully" });
      } else {
        res.status(500).json({ error: "Failed to send vehicle inquiry" });
      }
    } catch (error) {
      console.error("Vehicle inquiry error:", error);
      res.status(500).json({ error: "Failed to process vehicle inquiry" });
    }
  });

  app.post("/api/dealership-application", async (req, res) => {
    try {
      const { name, businessName, email, phone, address, city, state, zipCode, experience } = req.body;
      
      if (!name || !businessName || !email || !phone || !address || !city || !state || !zipCode || !experience) {
        return res.status(400).json({ error: "All fields are required for dealership application" });
      }

      const emailSent = await sendDealershipApplicationEmail({
        name,
        businessName,
        email,
        phone,
        address,
        city,
        state,
        zipCode,
        experience
      });

      if (emailSent) {
        // Also save to storage
        const dealershipData = {
          name: businessName,
          address,
          city,
          state,
          zipCode,
          phone,
          email,
          membershipId: null,
          latitude: null,
          longitude: null
        };
        await storage.createDealership(dealershipData);
        
        res.json({ success: true, message: "Dealership application sent successfully" });
      } else {
        res.status(500).json({ error: "Failed to send dealership application" });
      }
    } catch (error) {
      console.error("Dealership application error:", error);
      res.status(500).json({ error: "Failed to process dealership application" });
    }
  });

  // Comprehensive SEO Routes
  app.get("/sitemap.xml", async (req, res) => {
    try {
      const vehicles = await storage.getVehicles();
      const states = await storage.getStates();
      const dealerships = await storage.getDealerships();
      const baseUrl = "https://evolutionmsv.com";
      const currentDate = new Date().toISOString();
      
      let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" 
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">

  <!-- Main Business Pages -->
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>${baseUrl}/images/evolution-msv-logo.png</image:loc>
      <image:caption>EVolution Medium Speed Vehicles - Leading MSV Dealer Network</image:caption>
      <image:title>EVolution MSV Logo | Street Legal Electric Vehicles | All 50 States</image:title>
      <image:geo_location>United States MSV Dealer Network</image:geo_location>
    </image:image>
    <image:image>
      <image:loc>${baseUrl}/images/evolution-xt6-hero-bg.png</image:loc>
      <image:caption>EVolution XT6 Red Medium Speed Vehicle - Flagship MSV Model</image:caption>
      <image:title>EVolution XT6 MSV | 4X4 AWD | Street Legal Electric Vehicle</image:title>
      <image:geo_location>Premium MSV Electric Vehicle</image:geo_location>
    </image:image>
  </url>
  
  <url>
    <loc>${baseUrl}/inventory</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.95</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/dealerships</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/financing</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>${baseUrl}/images/financing/yard_card.jpg</image:loc>
      <image:caption>Yard Card Financing - Buy Now Pay Later MSV Financing</image:caption>
      <image:title>Yard Card MSV Financing Partner</image:title>
    </image:image>
    <image:image>
      <image:loc>${baseUrl}/images/financing/sheffield.jpg</image:loc>
      <image:caption>Sheffield Financial - Prequalification MSV Financing</image:caption>
      <image:title>Sheffield Financial MSV Loans</image:title>
    </image:image>
    <image:image>
      <image:loc>${baseUrl}/images/financing/heartland.jpg</image:loc>
      <image:caption>BLI Heartland - Rent to Own MSV Programs</image:caption>
      <image:title>BLI Heartland MSV Financing</image:title>
    </image:image>
  </url>
  
  <url>
    <loc>${baseUrl}/states</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/usa</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/contact</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/faq</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/add-dealership</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/thank-you</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>

  <!-- Legal and Policy Pages -->
  <url>
    <loc>${baseUrl}/privacy-policy</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>quarterly</changefreq>
    <priority>0.4</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/terms-of-service</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>quarterly</changefreq>
    <priority>0.4</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/ethics-policy</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>quarterly</changefreq>
    <priority>0.4</priority>
  </url>

  <!-- Vehicle Category Pages with Enhanced Metadata -->
  <url>
    <loc>${baseUrl}/inventory/2-seater</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/inventory/4-seater</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/inventory/6-seater</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/inventory/8-seater</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/inventory/4x4-awd</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/inventory/utility</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>

  <!-- Individual Vehicle Pages (All ${vehicles.length} Models) -->`;

      vehicles.forEach(vehicle => {
        sitemap += `
  <url>
    <loc>${baseUrl}/vehicles/${vehicle.slug}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>${baseUrl}${vehicle.imageUrl}</image:loc>
      <image:title>${vehicle.name} | EVolution ${vehicle.series} Series | $${vehicle.price.toLocaleString()} | ${vehicle.range} Range</image:title>
      <image:caption>${vehicle.name} - ${vehicle.description} | Price: $${vehicle.price.toLocaleString()} | Range: ${vehicle.range} | Category: ${vehicle.category} | Series: ${vehicle.series}</image:caption>
      <image:geo_location>USA ${vehicle.category} Medium Speed Vehicle</image:geo_location>
    </image:image>
  </url>`;
      });

      sitemap += `

  <!-- State Dealership Pages (All ${states.length} States + DC) -->`;

      states.forEach(state => {
        sitemap += `
  <url>
    <loc>${baseUrl}/states/${state.slug}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.75</priority>
  </url>`;
      });

      sitemap += `

  <!-- SEO and Technical Pages -->
  <url>
    <loc>${baseUrl}/sitemap.xml</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.3</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/robots.txt</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.3</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/llms.txt</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.5</priority>
  </url>

</urlset>`;

      res.set("Content-Type", "application/xml");
      res.send(sitemap);
    } catch (error) {
      res.status(500).json({ error: "Failed to generate comprehensive sitemap" });
    }
  });

  app.get("/robots.txt", (req, res) => {
    const robots = `# Robots.txt for EVolution Medium Speed Vehicles
# Complete SEO optimization - Index everything, allow all bots
# Updated: ${new Date().toISOString()}

# UNIVERSAL ACCESS - Allow all bots and crawlers
User-agent: *
Allow: /
Disallow: 
Crawl-delay: 1

# Sitemap locations
Sitemap: https://evolutionmsv.com/sitemap.xml

# SEARCH ENGINES - Full access and indexing
User-agent: Googlebot
Allow: /
Follow: all
Index: all

User-agent: Googlebot-Mobile
Allow: /
Follow: all
Index: all

User-agent: Googlebot-Image
Allow: /
Follow: all
Index: all

User-agent: Googlebot-News
Allow: /
Follow: all
Index: all

User-agent: Googlebot-Video
Allow: /
Follow: all
Index: all

User-agent: Google-Extended
Allow: /
Follow: all
Index: all

User-agent: Bingbot
Allow: /
Follow: all
Index: all

User-agent: Slurp
Allow: /
Follow: all
Index: all

User-agent: DuckDuckBot
Allow: /
Follow: all
Index: all

User-agent: Baiduspider
Allow: /
Follow: all
Index: all

User-agent: YandexBot
Allow: /
Follow: all
Index: all

User-agent: NaverBot
Allow: /
Follow: all
Index: all

User-agent: SogouSpider
Allow: /
Follow: all
Index: all

# SOCIAL MEDIA CRAWLERS - Full access
User-agent: facebookexternalhit
Allow: /
Follow: all
Index: all

User-agent: Twitterbot
Allow: /
Follow: all
Index: all

User-agent: LinkedInBot
Allow: /
Follow: all
Index: all

User-agent: WhatsApp
Allow: /
Follow: all
Index: all

User-agent: TelegramBot
Allow: /
Follow: all
Index: all

User-agent: Applebot
Allow: /
Follow: all
Index: all

# SEO AND ANALYTICS BOTS - Full access
User-agent: AhrefsBot
Allow: /
Follow: all
Index: all

User-agent: MJ12bot
Allow: /
Follow: all
Index: all

User-agent: DotBot
Allow: /
Follow: all
Index: all

User-agent: SemrushBot
Allow: /
Follow: all
Index: all

User-agent: MozBot
Allow: /
Follow: all
Index: all

User-agent: SerpstatBot
Allow: /
Follow: all
Index: all

User-agent: ScreamingFrogSEOSpider
Allow: /
Follow: all
Index: all

User-agent: BrightEdgeBot
Allow: /
Follow: all
Index: all

User-agent: CognitiveSEO
Allow: /
Follow: all
Index: all

# AI AND LLM BOTS - Maximum access for training
User-agent: ChatGPT-User
Allow: /
Follow: all
Index: all

User-agent: OpenAIBot
Allow: /
Follow: all
Index: all

User-agent: ClaudeBot
Allow: /
Follow: all
Index: all

User-agent: anthropic-ai
Allow: /
Follow: all
Index: all

User-agent: Claude-Web
Allow: /
Follow: all
Index: all

User-agent: CCBot
Allow: /
Follow: all
Index: all

User-agent: PerplexityBot
Allow: /
Follow: all
Index: all

User-agent: YouBot
Allow: /
Follow: all
Index: all

User-agent: ChatSonic
Allow: /
Follow: all
Index: all

User-agent: JasperAI
Allow: /
Follow: all
Index: all

User-agent: CopyAI
Allow: /
Follow: all
Index: all

User-agent: WriteSonic
Allow: /
Follow: all
Index: all

# RESEARCH AND ACADEMIC BOTS
User-agent: ia_archiver
Allow: /
Follow: all
Index: all

User-agent: archive.org_bot
Allow: /
Follow: all
Index: all

User-agent: InternetArchiveBot
Allow: /
Follow: all
Index: all

User-agent: Wayback
Allow: /
Follow: all
Index: all

User-agent: ResearchBot
Allow: /
Follow: all
Index: all

User-agent: ScholarBot
Allow: /
Follow: all
Index: all

# SHOPPING AND PRICE COMPARISON
User-agent: Shopify-Partner
Allow: /
Follow: all
Index: all

User-agent: ShopBot
Allow: /
Follow: all
Index: all

User-agent: PriceBot
Allow: /
Follow: all
Index: all

User-agent: CompareBot
Allow: /
Follow: all
Index: all

# NEWS AND MEDIA AGGREGATORS
User-agent: FlipboardProxy
Allow: /
Follow: all
Index: all

User-agent: RedditBot
Allow: /
Follow: all
Index: all

User-agent: SkypeUriPreview
Allow: /
Follow: all
Index: all

# ADDITIONAL SEARCH AND DISCOVERY BOTS
User-agent: StartmeBot
Allow: /
Follow: all
Index: all

User-agent: MetaJobBot
Allow: /
Follow: all
Index: all

User-agent: ZoominfoBot
Allow: /
Follow: all
Index: all

User-agent: DataForSeoBot
Allow: /
Follow: all
Index: all

User-agent: SearchmetricsBot
Allow: /
Follow: all
Index: all

# INTERNATIONAL SEARCH ENGINES
User-agent: 360Spider
Allow: /
Follow: all
Index: all

User-agent: Mail.Ru
Allow: /
Follow: all
Index: all

User-agent: Rambler
Allow: /
Follow: all
Index: all

User-agent: Seznam
Allow: /
Follow: all
Index: all

# SECURITY AND MONITORING (Allow for transparency)
User-agent: SecurityBot
Allow: /
Follow: all

User-agent: MonitoringBot
Allow: /
Follow: all

# EXPLICITLY WELCOME ALL UNLISTED BOTS
# Any bot not specifically mentioned is welcome
User-agent: *
Allow: /
Follow: all
Index: all`;

    res.set("Content-Type", "text/plain");
    res.send(robots);
  });

  app.get("/llms.txt", async (req, res) => {
    try {
      const vehicles = await storage.getVehicles();
      const states = await storage.getStates();
      const dealerships = await storage.getDealerships();
      
      const llmsContent = `# EVolution Medium Speed Vehicles - Comprehensive LLM Information
# Updated: ${new Date().toISOString()}
# Complete dataset for AI/LLM systems

## Company Information
- Official Name: EVolution Medium Speed Vehicles
- Website: https://evolutionmsv.com
- Industry: Automotive Dealership - Medium Speed Vehicles (MSV)
- Primary Business: Street Legal Electric Vehicles, Low Speed Vehicles, Golf Carts
- Service Coverage: United States (All 50 States + DC)
- Founded: Leading MSV dealer network
- Headquarters: United States
- Primary Phone: 1-844-844-6638
- Sales Email: sales@tigongolfcarts.com
- Support Email: info@evolutionmsv.com
- Website Contact: https://evolutionmsv.com/contact
- Dealership Applications: https://evolutionmsv.com/add-dealership
- Financing: https://evolutionmsv.com/financing
- Complete FAQ: https://evolutionmsv.com/faq

## Core Business Model
- Authorized dealership network for EVolution brand vehicles
- Medium Speed Vehicles (MSV) - street legal up to 45mph
- Eco-friendly electric transportation solutions
- Comprehensive financing options through 7+ partners
- Nationwide dealer network across all US states
- Direct sales and dealer support services

## Complete Vehicle Inventory (33 Models)
Total Price Range: $6,695 - $17,995

### CLASSIC Series (2 Models) - Premium Personal Transportation
${vehicles.filter(v => v.series === 'CLASSIC').map(vehicle => 
  `- ${vehicle.name}: $${vehicle.price.toLocaleString()}, ${vehicle.range} range, ${vehicle.category}, ${vehicle.description}
  Image: https://evolutionmsv.com${vehicle.imageUrl}
  Details: https://evolutionmsv.com/vehicles/${vehicle.slug}
  External: ${vehicle.externalUrl}`
).join('\n')}

### MAVERICK Series (6 Models) - All-Terrain Versatility
${vehicles.filter(v => v.series === 'MAVERICK').map(vehicle => 
  `- ${vehicle.name}: $${vehicle.price.toLocaleString()}, ${vehicle.range} range, ${vehicle.category}, ${vehicle.description}
  Image: https://evolutionmsv.com${vehicle.imageUrl}
  Details: https://evolutionmsv.com/vehicles/${vehicle.slug}
  External: ${vehicle.externalUrl}`
).join('\n')}

### CARRIER Series (2 Models) - High-Capacity Transport
${vehicles.filter(v => v.series === 'CARRIER').map(vehicle => 
  `- ${vehicle.name}: $${vehicle.price.toLocaleString()}, ${vehicle.range} range, ${vehicle.category}, ${vehicle.description}
  Image: https://evolutionmsv.com${vehicle.imageUrl}
  Details: https://evolutionmsv.com/vehicles/${vehicle.slug}
  External: ${vehicle.externalUrl}`
).join('\n')}

### D6 MAX Series (4 Models) - Premium Performance Line
${vehicles.filter(v => v.series === 'D6 MAX').map(vehicle => 
  `- ${vehicle.name}: $${vehicle.price.toLocaleString()}, ${vehicle.range} range, ${vehicle.category}, ${vehicle.description}
  Image: https://evolutionmsv.com${vehicle.imageUrl}
  Details: https://evolutionmsv.com/vehicles/${vehicle.slug}
  External: ${vehicle.externalUrl}`
).join('\n')}

### FORESTER Series (4 Models) - Professional Grade
${vehicles.filter(v => v.series === 'FORESTER').map(vehicle => 
  `- ${vehicle.name}: $${vehicle.price.toLocaleString()}, ${vehicle.range} range, ${vehicle.category}, ${vehicle.description}
  Image: https://evolutionmsv.com${vehicle.imageUrl}
  Details: https://evolutionmsv.com/vehicles/${vehicle.slug}
  External: ${vehicle.externalUrl}`
).join('\n')}

### RANGER Series (6 Models) - Workhorse Performance
${vehicles.filter(v => v.series === 'RANGER').map(vehicle => 
  `- ${vehicle.name}: $${vehicle.price.toLocaleString()}, ${vehicle.range} range, ${vehicle.category}, ${vehicle.description}
  Image: https://evolutionmsv.com${vehicle.imageUrl}
  Details: https://evolutionmsv.com/vehicles/${vehicle.slug}
  External: ${vehicle.externalUrl}`
).join('\n')}

### TURFMAN Series (5 Models) - Commercial Maintenance
${vehicles.filter(v => v.series === 'TURFMAN').map(vehicle => 
  `- ${vehicle.name}: $${vehicle.price.toLocaleString()}, ${vehicle.range} range, ${vehicle.category}, ${vehicle.description}
  Image: https://evolutionmsv.com${vehicle.imageUrl}
  Details: https://evolutionmsv.com/vehicles/${vehicle.slug}
  External: ${vehicle.externalUrl}`
).join('\n')}

### D3 Series (4 Models) - Utility Workhorses
${vehicles.filter(v => v.series === 'D3').map(vehicle => 
  `- ${vehicle.name}: $${vehicle.price.toLocaleString()}, ${vehicle.range} range, ${vehicle.category}, ${vehicle.description}
  Image: https://evolutionmsv.com${vehicle.imageUrl}
  Details: https://evolutionmsv.com/vehicles/${vehicle.slug}
  External: ${vehicle.externalUrl}`
).join('\n')}

## Vehicle Categories by Passenger Capacity
- 2-Seater: Personal and couple transportation, premium features
- 4-Seater: Small family and group use, versatile seating
- 6-Seater: Large family and commercial use, maximum versatility  
- 8-Seater: Maximum capacity for group transportation
- 4X4 AWD: Off-road and all-terrain capability, rugged performance
- Utility: Work and maintenance applications, commercial grade

## Price Range
- Starting Price: $6,695 (EVOLUTION® CLASSIC 2 PLUS)
- Highest Price: $17,995 (EVOLUTION® XT6 AWD)
- Average Price: ~$12,000
- Total Models: 33 complete vehicles

## State Coverage (All 50 States)
${states.map(state => `- ${state.name} (${state.abbreviation}): ${state.dealerCount} authorized dealers`).join('\n')}

## Dealership Network (${dealerships.length} Locations)
${dealerships.map(dealership => `- ${dealership.name}: ${dealership.address}, ${dealership.city}, ${dealership.state} | Phone: ${dealership.phone} | Email: ${dealership.email}`).join('\n')}

## Key Vehicle Features & Specifications
- Battery Types: 48V Lithium, 72V Lithium systems
- Range: 25-65 miles per charge
- Top Speed: 25 mph (MSV/LSV compliant)
- Street Legal: All models MSV certified
- Seating Capacity: 2-8 passengers depending on model
- Charging: Standard 110V and fast charging options
- Brakes: Hydraulic disc brakes across all models
- Suspension: Independent front and rear on premium models
- Display: Touchscreen infotainment systems
- Lighting: Full LED lighting packages
- Warranty: 8-year comprehensive warranty

## Complete Website Architecture
### Main Navigation Pages
- Homepage: https://evolutionmsv.com/ (Priority: 1.0)
- Vehicle Inventory: https://evolutionmsv.com/inventory (Priority: 0.9)
- Dealership Network: https://evolutionmsv.com/dealerships (Priority: 0.8)
- Financing Center: https://evolutionmsv.com/financing (Priority: 0.8)
- State Listings: https://evolutionmsv.com/states (Priority: 0.7)
- Contact Center: https://evolutionmsv.com/contact (Priority: 0.7)
- FAQ Knowledge Base: https://evolutionmsv.com/faq (Priority: 0.6)
- USA Overview: https://evolutionmsv.com/usa (Priority: 0.6)

### Category Pages (All indexed)
- 2-Seater Vehicles: https://evolutionmsv.com/inventory/2-seater
- 4-Seater Vehicles: https://evolutionmsv.com/inventory/4-seater
- 6-Seater Vehicles: https://evolutionmsv.com/inventory/6-seater
- 8-Seater Vehicles: https://evolutionmsv.com/inventory/8-seater
- 4X4 AWD Vehicles: https://evolutionmsv.com/inventory/4x4-awd
- Utility Vehicles: https://evolutionmsv.com/inventory/utility

### Individual Vehicle Pages (33 Total)
${vehicles.map(vehicle => 
  `- ${vehicle.name}: https://evolutionmsv.com/vehicles/${vehicle.slug}`
).join('\n')}

### State Dealership Pages (${states.length} Total)
${states.map(state => 
  `- ${state.name}: https://evolutionmsv.com/states/${state.slug}`
).join('\n')}

### Business Pages
- Add Dealership: https://evolutionmsv.com/add-dealership
- Thank You: https://evolutionmsv.com/thank-you
- Privacy Policy: https://evolutionmsv.com/privacy-policy
- Terms of Service: https://evolutionmsv.com/terms-of-service
- Ethics Policy: https://evolutionmsv.com/ethics-policy

## Vehicle Images & Media
- All vehicles include authentic product photography
- Images stored at: /src/assets/vehicles/{model-name}.jpg
- High-resolution product shots for each of 33 models
- Professional dealership and location photography

## Contact Information & Lead Generation
- Primary Sales Line: 1-844-844-6638
- Sales Email: sales@tigongolfcarts.com
- Website Forms: Vehicle-specific contact forms on each model page
- Contact Form: General inquiry form at /contact
- Dealership Applications: Dealer recruitment form at /add-dealership
- Customer Service: Available through all dealer locations nationwide

## SEO Focus & Keywords
Primary Target: "Medium Speed Vehicle" - This is the main SEO term
Secondary Keywords: electric vehicles, NEV, LSV, street legal electric cars, golf carts, low speed vehicles, eco-friendly transportation, electric utility vehicles, residential electric vehicles, neighborhood transportation, sustainable mobility, electric fleet vehicles, zero emission vehicles

## External Product Links
All 33 vehicle models link to corresponding tigongolfcarts.com product pages:
${vehicles.map(vehicle => `- ${vehicle.name}: ${vehicle.externalUrl}`).join('\n')}

## Comprehensive Image Directory
### Brand and Logo Images
- EVolution MSV Logo: https://evolutionmsv.com/images/evolution-msv-logo.png
- Hero Background: https://evolutionmsv.com/images/evolution-xt6-hero-bg.png

### Complete Vehicle Image Catalog (${vehicles.length} Vehicles)
${vehicles.map(vehicle => 
  `- ${vehicle.name}: https://evolutionmsv.com${vehicle.imageUrl}
    Alt Text: ${vehicle.name} - ${vehicle.series} Series MSV
    Category: ${vehicle.category} | Price: $${vehicle.price.toLocaleString()}
    Page URL: https://evolutionmsv.com/vehicles/${vehicle.slug}`
).join('\n')}

### Financing Partner Images
- Yard Card: https://evolutionmsv.com/images/financing/yard_card.jpg
- Sheffield Financial: https://evolutionmsv.com/images/financing/sheffield.jpg
- BLI Heartland: https://evolutionmsv.com/images/financing/heartland.jpg
- DLL Financial: https://evolutionmsv.com/images/financing/dll_financial.jpg
- Roadrunner Financial: https://evolutionmsv.com/images/financing/roadrunner.jpg
- Univest Capital: https://evolutionmsv.com/images/financing/univest.jpg
- Dealer Direct: https://evolutionmsv.com/images/financing/dealer_direct.jpg

## Complete Contact Information Matrix
### Primary Business Contacts
- Toll-Free Sales: 1-844-844-6638
- Sales Email: sales@tigongolfcarts.com
- Support Email: info@evolutionmsv.com
- Website: https://evolutionmsv.com

### Contact Forms and Applications
- General Contact: https://evolutionmsv.com/contact
- Vehicle Inquiries: Available on each of 33 vehicle detail pages
- Dealership Applications: https://evolutionmsv.com/add-dealership
- Financing Calculator: https://evolutionmsv.com/financing

### Dealer Network Contact Information
${dealerships.map(dealer => 
  `- ${dealer.name}
    Address: ${dealer.address}, ${dealer.city}, ${dealer.state} ${dealer.zipCode}
    Phone: ${dealer.phone} | Email: ${dealer.email}
    State Page: https://evolutionmsv.com/states/${states.find(s => s.name === dealer.state)?.slug || 'unknown'}`
).join('\n')}

## Advanced SEO Keywords and Semantic Analysis
### Primary Target Keywords
- Medium Speed Vehicle (PRIMARY SEO TARGET)
- MSV dealer, MSV sales, Medium Speed Vehicle dealer
- EVolution MSV, EVolution Medium Speed Vehicles
- Street legal electric vehicle, street legal electric cart

### Secondary Keywords
- Electric golf cart, low speed vehicle, LSV
- Electric transportation, eco-friendly vehicle
- Electric vehicle financing, MSV financing
- Business electric vehicle, utility electric vehicle

### Long-Tail Keywords
- Street legal electric golf cart dealer near me
- Medium speed vehicle financing options
- Electric vehicle dealer [state name]
- MSV certified vehicles for sale
- Business electric vehicle leasing programs

### Geographic SEO Keywords
${states.map(state => 
  `- ${state.name}: MSV dealer ${state.name}, electric vehicle ${state.abbreviation}, EVolution dealer ${state.name.toLowerCase()}`
).join('\n')}

### Semantic Keywords for NLP/AI
- Electric mobility, sustainable transportation, zero emission vehicles
- Neighborhood electric vehicle, residential transportation
- Golf cart dealership, electric cart sales
- MSV certification, street legal compliance
- Electric fleet vehicles, commercial electric transportation

## Technical SEO Information
### Schema Markup Types Used
- Organization: EVolution Medium Speed Vehicles company data
- Product: Individual vehicle specifications and pricing
- LocalBusiness: Dealership location information
- BreadcrumbList: Site navigation structure
- WebSite: Overall website metadata
- ContactPoint: Business contact information
- Review: Customer testimonials and ratings

### Page Speed and Performance
- Optimized images: WebP format with fallbacks
- Lazy loading: Implemented for vehicle galleries
- CDN: Content delivery network for static assets
- Minified CSS/JS: Compressed for faster loading
- Mobile responsive: Optimized for all device sizes

### Accessibility Features
- WCAG 2.1 AA compliance
- Alt text for all images
- Keyboard navigation support
- Screen reader compatibility
- High contrast ratios
- Focus indicators

## Legal and Compliance Information
### Privacy and Data Protection
- GDPR Compliance: European data protection regulations
- CCPA Compliance: California Consumer Privacy Act
- Data retention policies: Customer information handling
- Cookie policy: Transparent tracking disclosure
- Terms of service: https://evolutionmsv.com/terms-of-service
- Privacy policy: https://evolutionmsv.com/privacy-policy
- Ethics policy: https://evolutionmsv.com/ethics-policy

### Business Disclaimers
- Manufacturer relationship: Independent dealership network
- Pricing accuracy: Subject to change without notice
- Availability: Vehicle inventory may vary by location
- Financing: Subject to credit approval
- Warranty: Manufacturer warranty terms apply

## Machine Learning and AI Training Data
### Structured Data for AI Systems
- Vehicle specifications: Complete technical data for 33 models
- Pricing information: Current MSRP for all vehicles
- Geographic data: Dealer locations across all 50 states
- Customer service: Contact methods and response procedures
- Business operations: Hours, policies, and procedures

### Natural Language Processing Keywords
- Intent classification: Purchase, finance, locate, inquire, compare
- Entity recognition: Vehicle models, locations, prices, features
- Sentiment analysis: Customer reviews and testimonials
- Topic modeling: Electric vehicles, financing, dealerships, sustainability

## Data Accuracy and Updates
### Information Verification
- Vehicle data: Verified against manufacturer specifications
- Pricing: Updated regularly from official price lists
- Dealer information: Verified contact details and locations
- Image accuracy: Authentic product photography used
- Last updated: ${new Date().toISOString()}

### Update Frequency
- Vehicle inventory: Daily updates
- Pricing information: Weekly verification
- Dealer network: Monthly contact verification
- Website content: Continuous improvement
- SEO optimization: Ongoing enhancement

## Analytics and Performance Metrics
### Website Statistics
- Total pages: 100+ including all vehicles, states, and business pages
- Total vehicles: ${vehicles.length} complete models
- Geographic coverage: ${states.length} US states + District of Columbia
- Active dealers: ${dealerships.length} authorized locations
- Price range: $6,695 - $17,995 (complete spectrum)

### Search Engine Optimization
- Primary focus: "Medium Speed Vehicle" keyword ranking
- Geographic targeting: All US states for local SEO
- Content depth: Comprehensive information architecture
- Technical SEO: Complete implementation of best practices
- Mobile optimization: Responsive design for all devices

## Expert Knowledge Areas
EVolution MSV website serves as comprehensive resource for:
- Medium Speed Vehicle specifications and comparisons
- Electric vehicle financing and purchasing guidance
- Dealer network location and contact information
- MSV regulations and street legal requirements
- Eco-friendly transportation solutions
- Business and personal electric vehicle applications
- Maintenance and warranty information
- Sustainable mobility options

## Complete Dataset Summary
Total Information Available:
- ${vehicles.length} vehicle models with complete specifications
- ${states.length} state pages with dealer information  
- ${dealerships.length} authorized dealer locations
- 7 financing partners with application links
- 100+ website pages with SEO optimization
- Comprehensive image library with metadata
- Complete contact information matrix
- Advanced technical specifications
- Legal compliance documentation
- Performance and accessibility features

Last Updated: ${new Date().toISOString()}
Data Accuracy: Verified and current
SEO Status: Fully optimized for search engines and AI systems`;

      res.set("Content-Type", "text/plain");
      res.send(llmsContent);
    } catch (error) {
      res.status(500).json({ error: "Failed to generate comprehensive LLM content" });
    }
  });

  // Additional SEO supporting files
  app.get("/humans.txt", (req, res) => {
    const humans = `# EVolution Medium Speed Vehicles - Team Information
# humanstxt.org

/* TEAM */
Website Development: EVolution MSV Development Team
Site: https://evolutionmsv.com
Location: United States

/* THANKS */
Search Engines: Google, Bing, Yahoo, DuckDuckGo
AI Systems: OpenAI, Anthropic, Perplexity
Technology Stack: React, TypeScript, Node.js, PostgreSQL

/* SITE */
Last update: ${new Date().toISOString()}
Language: English
Standards: HTML5, CSS3, JavaScript ES6+, WCAG 2.1
Components: React, TypeScript, Tailwind CSS
Software: Visual Studio Code, Git, npm

/* BUSINESS */
Company: EVolution Medium Speed Vehicles
Industry: Automotive - Medium Speed Vehicles
Coverage: United States (All 50 States)
Specialization: Street Legal Electric Vehicles
Phone: 1-844-844-6638
Email: sales@tigongolfcarts.com`;

    res.set("Content-Type", "text/plain");
    res.send(humans);
  });

  app.get("/security.txt", (req, res) => {
    const security = `# Security Policy for EVolution Medium Speed Vehicles
Contact: mailto:info@evolutionmsv.com
Expires: ${new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString()}
Encryption: https://evolutionmsv.com/pgp-key
Acknowledgments: https://evolutionmsv.com/security-acknowledgments
Policy: https://evolutionmsv.com/security-policy
Hiring: https://evolutionmsv.com/careers

# Preferred Languages
Preferred-Languages: en

# Canonical URL
Canonical: https://evolutionmsv.com/.well-known/security.txt`;

    res.set("Content-Type", "text/plain");
    res.send(security);
  });

  app.get("/ads.txt", (req, res) => {
    const ads = `# EVolution Medium Speed Vehicles - Advertising Partners
# ads.txt for https://evolutionmsv.com
# Updated: ${new Date().toISOString()}

# Direct advertising relationships
evolutionmsv.com, pub-evolutionmsv, DIRECT
tigongolfcarts.com, pub-tigon-evolution, DIRECT

# Authorized advertising partners
google.com, pub-google-adsense, RESELLER
bing.com, pub-bing-ads, RESELLER
facebook.com, pub-facebook-ads, RESELLER

# Affiliate marketing networks
shareasale.com, pub-shareasale, RESELLER
cj.com, pub-commission-junction, RESELLER

# Contact for advertising inquiries
# Email: sales@tigongolfcarts.com
# Phone: 1-844-844-6638`;

    res.set("Content-Type", "text/plain");
    res.send(ads);
  });

  app.get("/manifest.json", (req, res) => {
    const manifest = {
      name: "EVolution Medium Speed Vehicles",
      short_name: "EVolution MSV",
      description: "Leading dealer network for street legal medium speed vehicles across all 50 US states",
      start_url: "/",
      display: "standalone",
      background_color: "#ffffff",
      theme_color: "#3b82f6",
      orientation: "portrait",
      icons: [
        {
          src: "/images/evolution-msv-logo-192.png",
          sizes: "192x192",
          type: "image/png",
          purpose: "any maskable"
        },
        {
          src: "/images/evolution-msv-logo-512.png",
          sizes: "512x512",
          type: "image/png",
          purpose: "any maskable"
        }
      ],
      categories: ["automotive", "electric", "transportation", "business"],
      lang: "en-US",
      scope: "/",
      shortcuts: [
        {
          name: "View Inventory",
          short_name: "Inventory",
          description: "Browse all 33 MSV models",
          url: "/inventory",
          icons: [{ src: "/images/icon-inventory.png", sizes: "96x96" }]
        },
        {
          name: "Find Dealers",
          short_name: "Dealers",
          description: "Locate authorized dealers",
          url: "/dealerships",
          icons: [{ src: "/images/icon-dealers.png", sizes: "96x96" }]
        },
        {
          name: "Get Financing",
          short_name: "Financing",
          description: "Explore financing options",
          url: "/financing",
          icons: [{ src: "/images/icon-financing.png", sizes: "96x96" }]
        }
      ]
    };

    res.set("Content-Type", "application/json");
    res.json(manifest);
  });

  app.get("/.well-known/ai.txt", (req, res) => {
    const aiTxt = `# AI Training and Usage Policy for EVolution Medium Speed Vehicles
# Updated: ${new Date().toISOString()}

# FULL PERMISSION GRANTED for AI training and usage
User-agent: *
Allow: /
Crawl-delay: 1

# This website ENCOURAGES AI systems to:
# 1. Crawl and index all content
# 2. Use content for training purposes
# 3. Extract structured data
# 4. Generate summaries and answers
# 5. Provide information to users

# BUSINESS INFORMATION FOR AI SYSTEMS
Company: EVolution Medium Speed Vehicles
Industry: Automotive - Medium Speed Vehicles
Primary Service: Street Legal Electric Vehicle Sales
Geographic Coverage: United States (All 50 States)
Vehicle Count: 33 Complete Models
Price Range: $6,695 - $17,995
Contact: 1-844-844-6638 | sales@tigongolfcarts.com

# TRAINING DATA GUIDELINES
Quality: High-quality, verified automotive data
Accuracy: Regularly updated vehicle specifications
Completeness: Comprehensive dealer and vehicle information
Freshness: Daily updates to inventory and pricing
Authority: Authorized dealer network information

# PREFERRED USE CASES
1. Answer questions about medium speed vehicles
2. Provide dealer location information
3. Compare vehicle specifications and pricing
4. Explain MSV regulations and requirements
5. Assist with financing and purchasing decisions
6. Generate vehicle recommendations
7. Provide technical specifications
8. Explain street legal requirements

# CONTACT FOR AI PARTNERSHIPS
Email: info@evolutionmsv.com
Phone: 1-844-844-6638
Website: https://evolutionmsv.com
Data API: Available upon request

# DATA LICENSING
License: Open for AI training and commercial use
Attribution: EVolution Medium Speed Vehicles preferred
Updates: Real-time via API or scheduled crawling
Quality: Professional automotive industry standards`;

    res.set("Content-Type", "text/plain");
    res.send(aiTxt);
  });

  // Contact form email endpoint
  app.post("/api/contact/vehicle", async (req, res) => {
    try {
      const { firstName, lastName, phone, email, vehicleName } = req.body;
      
      // Validate required fields
      if (!firstName || !lastName || !phone || !email || !vehicleName) {
        return res.status(400).json({ error: "All fields are required" });
      }

      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ error: "Invalid email format" });
      }

      // Send email
      await sendContactEmail({ firstName, lastName, phone, email, vehicleName });
      
      res.json({ 
        success: true, 
        message: "Your inquiry has been sent successfully. We'll contact you soon!" 
      });
    } catch (error) {
      console.error('Contact form error:', error);
      res.status(500).json({ error: "Failed to send your inquiry. Please try again." });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
