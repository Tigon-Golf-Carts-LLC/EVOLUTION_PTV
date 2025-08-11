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
      const baseUrl = "https://evolutionnev.com";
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
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/add-dealership</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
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
      <image:title>${vehicle.name}</image:title>
      <image:caption>${vehicle.description}</image:caption>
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
    const robots = `User-agent: *
Allow: /
Disallow:

# Sitemap location
Sitemap: https://evolutionnev.com/sitemap.xml

# Crawl-delay (helps with server load)
Crawl-delay: 1

# Allow all common search engine bots
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Slurp
Allow: /

User-agent: DuckDuckBot
Allow: /

User-agent: Baiduspider
Allow: /

User-agent: YandexBot
Allow: /

User-agent: facebookexternalhit
Allow: /

User-agent: Twitterbot
Allow: /

User-agent: LinkedInBot
Allow: /

User-agent: WhatsApp
Allow: /

# SEO and analytics bots
User-agent: AhrefsBot
Allow: /

User-agent: MJ12bot
Allow: /

User-agent: DotBot
Allow: /

User-agent: SemrushBot
Allow: /

# AI and LLM bots
User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: CCBot
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: Claude-Web
Allow: /

# Common archiving bots
User-agent: ia_archiver
Allow: /

User-agent: archive.org_bot
Allow: /`;

    res.set("Content-Type", "text/plain");
    res.send(robots);
  });

  app.get("/llms.txt", async (req, res) => {
    try {
      const vehicles = await storage.getVehicles();
      const states = await storage.getStates();
      const dealerships = await storage.getDealerships();
      
      const llmsContent = `# EVolution Neighborhood Electric Vehicles - LLM Information

## Company Information
- Name: EVolution Neighborhood Electric Vehicles
- Website: https://evolutionnev.com
- Industry: Automotive Dealership - Neighborhood Electric Vehicles (NEV)
- Specialization: Street Legal Electric Vehicles, Low Speed Vehicles (LSV), Golf Carts
- Service Area: United States (All 50 States)
- Primary Phone: 1-844-844-6638
- Sales Email: sales@tigongolfcarts.com
- Website Contact: evolutionnev.com/contact

## Complete Vehicle Inventory (33 Models)

### CLASSIC Series (2 Models)
${vehicles.filter(v => v.series === 'CLASSIC').map(vehicle => 
  `- ${vehicle.name}: $${vehicle.price.toLocaleString()}, ${vehicle.range} range, ${vehicle.category}, ${vehicle.description}`
).join('\n')}

### MAVERICK Series (6 Models)
${vehicles.filter(v => v.series === 'MAVERICK').map(vehicle => 
  `- ${vehicle.name}: $${vehicle.price.toLocaleString()}, ${vehicle.range} range, ${vehicle.category}, ${vehicle.description}`
).join('\n')}

### CARRIER Series (2 Models)
${vehicles.filter(v => v.series === 'CARRIER').map(vehicle => 
  `- ${vehicle.name}: $${vehicle.price.toLocaleString()}, ${vehicle.range} range, ${vehicle.category}, ${vehicle.description}`
).join('\n')}

### D6 MAX Series (4 Models)
${vehicles.filter(v => v.series === 'D6 MAX').map(vehicle => 
  `- ${vehicle.name}: $${vehicle.price.toLocaleString()}, ${vehicle.range} range, ${vehicle.category}, ${vehicle.description}`
).join('\n')}

### FORESTER Series (4 Models)
${vehicles.filter(v => v.series === 'FORESTER').map(vehicle => 
  `- ${vehicle.name}: $${vehicle.price.toLocaleString()}, ${vehicle.range} range, ${vehicle.category}, ${vehicle.description}`
).join('\n')}

### RANGER Series (6 Models)
${vehicles.filter(v => v.series === 'RANGER').map(vehicle => 
  `- ${vehicle.name}: $${vehicle.price.toLocaleString()}, ${vehicle.range} range, ${vehicle.category}, ${vehicle.description}`
).join('\n')}

### TURFMAN Series (5 Models)
${vehicles.filter(v => v.series === 'TURFMAN').map(vehicle => 
  `- ${vehicle.name}: $${vehicle.price.toLocaleString()}, ${vehicle.range} range, ${vehicle.category}, ${vehicle.description}`
).join('\n')}

### D3 Series (4 Models)
${vehicles.filter(v => v.series === 'D3').map(vehicle => 
  `- ${vehicle.name}: $${vehicle.price.toLocaleString()}, ${vehicle.range} range, ${vehicle.category}, ${vehicle.description}`
).join('\n')}

## Vehicle Categories by Passenger Capacity
- 2 Seater: CLASSIC 2 PLUS, CLASSIC 2 PRO (true passenger vehicles)
- 4 Seater: CLASSIC 4-seaters, MAVERICK models, RANGER models, FORESTER 4 Plus, D6 MAX GT4, XT4
- 6 Seater: MAVERICK 6/4+2 models, CARRIER 6 Plus, RANGER 6 models, FORESTER 6 Plus, D6 MAX GT6, XT6
- 8 Seater: CARRIER 8 Plus
- 4X4 AWD: XT4 and XT6 models (exclusive off-road category)
- Utility Vehicles: D3 models, TURFMAN models (work/maintenance vehicles)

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
- Top Speed: 25 mph (NEV/LSV compliant)
- Street Legal: All models NEV certified
- Seating Capacity: 2-8 passengers depending on model
- Charging: Standard 110V and fast charging options
- Brakes: Hydraulic disc brakes across all models
- Suspension: Independent front and rear on premium models
- Display: Touchscreen infotainment systems
- Lighting: Full LED lighting packages
- Warranty: 8-year comprehensive warranty

## Website Pages & Structure
- Homepage: evolutionnev.com/
- Vehicle Inventory: evolutionnev.com/inventory
- Vehicle Categories: /inventory/2-seater, /inventory/4-seater, /inventory/6-seater, /inventory/8-seater, /inventory/4x4-awd, /inventory/utility
- Individual Vehicles: evolutionnev.com/vehicles/{vehicle-slug}
- Dealership Locator: evolutionnev.com/dealerships
- State Pages: evolutionnev.com/states/{state-slug}
- Contact Forms: evolutionnev.com/contact
- Financing Calculator: evolutionnev.com/financing
- Add Dealership: evolutionnev.com/add-dealership
- Legal Pages: evolutionnev.com/privacy-policy, evolutionnev.com/terms-of-service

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
Primary Target: "Neighborhood Electric Vehicle" - This is the main SEO term
Secondary Keywords: electric vehicles, NEV, LSV, street legal electric cars, golf carts, low speed vehicles, eco-friendly transportation, electric utility vehicles, residential electric vehicles, neighborhood transportation, sustainable mobility, electric fleet vehicles, zero emission vehicles

## External Product Links
All 33 vehicle models link to corresponding tigongolfcarts.com product pages:
${vehicles.map(vehicle => `- ${vehicle.name}: ${vehicle.externalUrl}`).join('\n')}

## Legal Disclaimer
EVolution NEV website is operated by an EVolution Golf Cart Dealership and is not directly affiliated with EVOLUTION ELECTRIC VEHICLES manufacturer. All product information, pricing, and specifications are provided by authorized dealership network.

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
