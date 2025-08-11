import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { sendContactEmail } from "./email";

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

  // SEO Routes
  app.get("/sitemap.xml", async (req, res) => {
    try {
      const vehicles = await storage.getVehicles();
      const states = await storage.getStates();
      const baseUrl = req.protocol + "://" + req.get("host");
      
      let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/inventory</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${baseUrl}/dealerships</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/usa</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/states</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/contact</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>${baseUrl}/privacy-policy</loc>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
  <url>
    <loc>${baseUrl}/terms-of-service</loc>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>`;

      // Add vehicle pages
      vehicles.forEach(vehicle => {
        sitemap += `
  <url>
    <loc>${baseUrl}/inventory/${vehicle.slug}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`;
      });

      // Add state pages
      states.forEach(state => {
        sitemap += `
  <url>
    <loc>${baseUrl}/states/${state.slug}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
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

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Slurp
Allow: /

User-agent: facebookexternalhit
Allow: /

User-agent: Twitterbot
Allow: /

User-agent: LinkedInBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${req.protocol}://${req.get("host")}/sitemap.xml`;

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
- Industry: Automotive Dealership - Electric Vehicles
- Specialization: Neighborhood Electric Vehicles (NEV), Low Speed Vehicles (LSV)
- Service Area: United States (All 50 States)

## Vehicle Models
${vehicles.map(vehicle => `- ${vehicle.name}: $${vehicle.price.toLocaleString()}, ${vehicle.range} mile range, ${vehicle.category} category`).join('\n')}

## State Coverage
${states.map(state => `- ${state.name} (${state.abbreviation}): ${state.dealerCount} dealers`).join('\n')}

## Dealership Locations
${dealerships.map(dealership => `- ${dealership.name}: ${dealership.city}, ${dealership.state} - ${dealership.phone}`).join('\n')}

## Key Features
- Zero emissions electric vehicles
- NEV/LSV certified for street legal operation
- Ranges from 25-65 miles per charge
- Prices starting from $24,999
- Comprehensive warranty coverage
- Nationwide dealer network
- Service and parts support

## Contact Information
- Phone: 1-800-EVOLUTION
- Email: info@evolutionnev.com
- Customer Service: Available at all dealer locations

## SEO Keywords
electric vehicles, neighborhood electric vehicles, NEV, LSV, eco-friendly transportation, electric cars, sustainable mobility, urban transportation, residential electric vehicles, low speed vehicles, street legal electric vehicles`;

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
