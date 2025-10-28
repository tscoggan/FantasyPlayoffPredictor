import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Yahoo auth tokens stored per session
export const yahooTokens = pgTable("yahoo_tokens", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: text("session_id").notNull().unique(),
  accessToken: text("access_token").notNull(),
  refreshToken: text("refresh_token"),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// League data from Yahoo
export const leagues = pgTable("leagues", {
  id: varchar("id").primaryKey(),
  leagueKey: text("league_key").notNull().unique(),
  name: text("name").notNull(),
  season: integer("season").notNull(),
  currentWeek: integer("current_week").notNull(),
  numTeams: integer("num_teams").notNull(),
  playoffTeams: integer("playoff_teams").notNull(),
  lastUpdated: timestamp("last_updated").notNull().defaultNow(),
});

export const insertLeagueSchema = createInsertSchema(leagues).omit({ id: true });
export type InsertLeague = z.infer<typeof insertLeagueSchema>;
export type League = typeof leagues.$inferSelect;

// Team data from Yahoo
export const teams = pgTable("teams", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  leagueKey: text("league_key").notNull(),
  teamKey: text("team_key").notNull().unique(),
  name: text("name").notNull(),
  ownerName: text("owner_name").notNull(),
  wins: integer("wins").notNull().default(0),
  losses: integer("losses").notNull().default(0),
  ties: integer("ties").notNull().default(0),
  pointsFor: real("points_for").notNull().default(0),
  pointsAgainst: real("points_against").notNull().default(0),
});

export const insertTeamSchema = createInsertSchema(teams).omit({ id: true });
export type InsertTeam = z.infer<typeof insertTeamSchema>;
export type Team = typeof teams.$inferSelect;

// Simulation results
export const simulations = pgTable("simulations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  leagueKey: text("league_key").notNull(),
  simulationCount: integer("simulation_count").notNull(),
  results: jsonb("results").notNull(), // Array of team probabilities
  scenarios: jsonb("scenarios").notNull(), // Clinching scenarios for each team
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertSimulationSchema = createInsertSchema(simulations).omit({ id: true, createdAt: true });
export type InsertSimulation = z.infer<typeof insertSimulationSchema>;
export type Simulation = typeof simulations.$inferSelect;

// Types for simulation results
export const teamProbabilitySchema = z.object({
  teamKey: z.string(),
  teamName: z.string(),
  playoffProbability: z.number(),
  rank: z.number(),
  wins: z.number(),
  losses: z.number(),
  pointsFor: z.number(),
  pointsAgainst: z.number(),
});

export type TeamProbability = z.infer<typeof teamProbabilitySchema>;

export const scenarioSchema = z.object({
  type: z.enum(["clinch", "eliminate", "help", "neutral"]),
  description: z.string(),
});

export const teamScenariosSchema = z.object({
  teamKey: z.string(),
  teamName: z.string(),
  magicNumber: z.number().optional(),
  eliminationNumber: z.number().optional(),
  scenarios: z.array(scenarioSchema),
  playoffProbability: z.number(),
});

export type TeamScenarios = z.infer<typeof teamScenariosSchema>;
