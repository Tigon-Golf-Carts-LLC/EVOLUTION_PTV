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

  // SEO Routes
  app.get("/sitemap.xml", async (req, res) => {
    try {
      const vehicles = await storage.getVehicles();
      const states = await storage.getStates();
      const baseUrl = "https://evolutionmsv.com";
      const currentDate = new Date().toISOString();
      
      let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" 
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">

  <!-- Main Pages -->
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>${baseUrl}/images/evolution-msv-logo.png</image:loc>
      <image:caption>EVolution Medium Speed Vehicles Logo</image:caption>
      <image:title>EVolution MSV - Street Legal Electric Vehicles</image:title>
    </image:image>
  </url>
  
  <url>
    <loc>${baseUrl}/inventory</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/dealerships</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/states</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/usa</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/contact</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/financing</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/add-dealership</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/faq</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/privacy-policy</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/terms-of-service</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/ethics-policy</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/thank-you</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.4</priority>
  </url>

  <!-- Vehicle Category Pages -->
  <url>
    <loc>${baseUrl}/inventory/2-seater</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/inventory/4-seater</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/inventory/6-seater</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/inventory/8-seater</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/inventory/4x4-awd</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/inventory/utility</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>

  <!-- Individual Vehicle Pages with Images -->`;

      vehicles.forEach(vehicle => {
        sitemap += `
  <url>
    <loc>${baseUrl}/vehicles/${vehicle.slug}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>${baseUrl}${vehicle.imageUrl}</image:loc>
      <image:title>${vehicle.name} | EVolution ${vehicle.series} Series MSV | Street Legal Electric Vehicle</image:title>
      <image:caption>${vehicle.name} - ${vehicle.description} | Price: $${vehicle.price.toLocaleString()} | Range: ${vehicle.range} | Category: ${vehicle.category}</image:caption>
      <image:geo_location>${vehicle.category} Medium Speed Vehicle</image:geo_location>
    </image:image>
  </url>`;
      });

      sitemap += `

  <!-- State Pages -->`;

      states.forEach(state => {
        sitemap += `
  <url>
    <loc>${baseUrl}/states/${state.slug}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`;
      });

      sitemap += `

</urlset>`;

      res.set("Content-Type", "application/xml");
      res.send(sitemap);
    } catch (error) {
      res.status(500).json({ error: "Failed to generate sitemap" });
    }
  });

  app.get("/robots.txt", (req, res) => {
    const robots = `# Robots.txt for EVolution Medium Speed Vehicles
# Updated: ${new Date().toISOString()}

# Allow all bots and crawlers - Index everything, do follow all links
User-agent: *
Allow: /
Disallow: 
Crawl-delay: 1

# Sitemap location
Sitemap: https://evolutionmsv.com/sitemap.xml

# Explicitly allow all major search engines
User-agent: Googlebot
Allow: /
Follow: all

User-agent: Bingbot
Allow: /
Follow: all

User-agent: Slurp
Allow: /
Follow: all

User-agent: DuckDuckBot
Allow: /
Follow: all

User-agent: Baiduspider
Allow: /
Follow: all

User-agent: YandexBot
Allow: /
Follow: all

User-agent: facebookexternalhit
Allow: /
Follow: all

User-agent: Twitterbot
Allow: /
Follow: all

User-agent: LinkedInBot
Allow: /
Follow: all

User-agent: WhatsApp
Allow: /
Follow: all

# SEO and analytics bots
User-agent: AhrefsBot
Allow: /
Follow: all

User-agent: MJ12bot
Allow: /
Follow: all

User-agent: DotBot
Allow: /
Follow: all

User-agent: SemrushBot
Allow: /
Follow: all

User-agent: MozBot
Allow: /
Follow: all

User-agent: SerpstatBot
Allow: /
Follow: all

# AI and LLM bots - Full access allowed
User-agent: ChatGPT-User
Allow: /
Follow: all

User-agent: ClaudeBot
Allow: /
Follow: all

User-agent: Google-Extended
Allow: /
Follow: all

User-agent: CCBot
Allow: /
Follow: all

User-agent: anthropic-ai
Allow: /
Follow: all

User-agent: Claude-Web
Allow: /
Follow: all

User-agent: OpenAIBot
Allow: /
Follow: all

User-agent: PerplexityBot
Allow: /
Follow: all

User-agent: BingBot
Allow: /
Follow: all

# Common archiving and research bots
User-agent: ia_archiver
Allow: /
Follow: all

User-agent: archive.org_bot
Allow: /
Follow: all

User-agent: SemrushBot
Allow: /
Follow: all

# Mobile crawlers
User-agent: Googlebot-Mobile
Allow: /
Follow: all

User-agent: Googlebot-Image
Allow: /
Follow: all

User-agent: Googlebot-News
Allow: /
Follow: all

User-agent: Googlebot-Video
Allow: /
Follow: all`;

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

## Legal Disclaimer
EVolution MSV website is operated by an EVolution Golf Cart Dealership and is not directly affiliated with EVOLUTION ELECTRIC VEHICLES manufacturer. All product information, pricing, and specifications are provided by authorized dealership network.

## Data Updated: ${new Date().toLocaleDateString()}
Total Vehicles: ${vehicles.length} models
Total States: ${states.length} states
Total Dealerships: ${dealerships.length} locations`;

      res.set("Content-Type", "text/plain");
      res.send(llmsContent);
    } catch (error) {
      res.status(500).json({ error: "Failed to generate LLMs content" });
    }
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
