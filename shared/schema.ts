import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  phone: text("phone").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const labourProfiles = pgTable("labour_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  skills: text("skills").array().notNull(),
  experience: text("experience"),
  location: text("location").notNull(),
  availability: text("availability"),
  photoUrl: text("photo_url"),
});

export const hirerProfiles = pgTable("hirer_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  companyName: text("company_name"),
  location: text("location").notNull(),
  contactPerson: text("contact_person"),
  photoUrl: text("photo_url"),
});

export const jobs = pgTable("jobs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  hirerId: varchar("hirer_id").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  location: text("location").notNull(),
  wage: text("wage").notNull(),
  workersNeeded: integer("workers_needed").notNull(),
  workersHired: integer("workers_hired").default(0).notNull(),
  startDate: text("start_date").notNull(),
  duration: text("duration"),
  status: text("status").default("active").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const applications = pgTable("applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  jobId: varchar("job_id").notNull(),
  labourId: varchar("labour_id").notNull(),
  status: text("status").default("pending").notNull(),
  appliedAt: timestamp("applied_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertLabourProfileSchema = createInsertSchema(labourProfiles).omit({
  id: true,
});

export const insertHirerProfileSchema = createInsertSchema(hirerProfiles).omit({
  id: true,
});

export const insertJobSchema = createInsertSchema(jobs).omit({
  id: true,
  workersHired: true,
  status: true,
  createdAt: true,
});

export const insertApplicationSchema = createInsertSchema(applications).omit({
  id: true,
  appliedAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertLabourProfile = z.infer<typeof insertLabourProfileSchema>;
export type LabourProfile = typeof labourProfiles.$inferSelect;

export type InsertHirerProfile = z.infer<typeof insertHirerProfileSchema>;
export type HirerProfile = typeof hirerProfiles.$inferSelect;

export type InsertJob = z.infer<typeof insertJobSchema>;
export type Job = typeof jobs.$inferSelect;

export type InsertApplication = z.infer<typeof insertApplicationSchema>;
export type Application = typeof applications.$inferSelect;
