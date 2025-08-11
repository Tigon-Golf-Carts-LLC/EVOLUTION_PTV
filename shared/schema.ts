import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const vehicles = pgTable("vehicles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  model: text("model").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description").notNull(),
  price: integer("price").notNull(),
  range: text("range").notNull(),
  features: jsonb("features").$type<string[]>().default([]),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull(),
  series: text("series").notNull(), // CLASSIC, MAVERICK, RANGER, etc.
  externalUrl: text("external_url"), // URL to tigongolfcarts.com product page
  isAvailable: boolean("is_available").default(true),
  isFeatured: boolean("is_featured").default(false),
  // Detailed specifications
  specifications: jsonb("specifications").$type<{
    power: {
      battery: string;
      motor: string;
      controller: string;
      topSpeed: string;
      charger?: string;
    };
    dimensions: {
      length: string;
      width: string;
      height: string;
      chassis?: string;
    };
    features: {
      touchscreen?: string;
      brakes: string;
      suspension?: string;
      windshield?: string;
      seating: string;
      lights: string;
      assembly?: string;
      warranty: string;
    };
    capacity: {
      passengers: string;
      payload?: string;
      cargoSpace?: string;
      groundClearance?: string;
    };
  }>().default({
    power: { battery: "", motor: "", controller: "", topSpeed: "" },
    dimensions: { length: "", width: "", height: "" },
    features: { brakes: "", seating: "", lights: "", warranty: "" },
    capacity: { passengers: "" }
  }),
});

export const dealerships = pgTable("dealerships", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  address: text("address").notNull(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  zipCode: text("zip_code").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  latitude: text("latitude"),
  longitude: text("longitude"),
});

export const states = pgTable("states", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  abbreviation: text("abbreviation").notNull().unique(),
  slug: text("slug").notNull().unique(),
  description: text("description").notNull(),
  dealerCount: integer("dealer_count").default(0),
  emoji: text("emoji").notNull(),
});

export const insertVehicleSchema = createInsertSchema(vehicles).pick({
  name: true,
  model: true,
  slug: true,
  description: true,
  price: true,
  range: true,
  features: true,
  imageUrl: true,
  category: true,
  series: true,
  isAvailable: true,
  isFeatured: true,
  specifications: true,
});

export const insertDealershipSchema = createInsertSchema(dealerships).pick({
  name: true,
  address: true,
  city: true,
  state: true,
  zipCode: true,
  phone: true,
  email: true,
  latitude: true,
  longitude: true,
});

export const insertStateSchema = createInsertSchema(states).pick({
  name: true,
  abbreviation: true,
  slug: true,
  description: true,
  dealerCount: true,
  emoji: true,
});

export type InsertVehicle = z.infer<typeof insertVehicleSchema>;
export type Vehicle = typeof vehicles.$inferSelect;
export type InsertDealership = z.infer<typeof insertDealershipSchema>;
export type Dealership = typeof dealerships.$inferSelect;
export type InsertState = z.infer<typeof insertStateSchema>;
export type State = typeof states.$inferSelect;
