import {
  pgTable,
  serial,
  text,
  integer,
  timestamp,
  jsonb,
  uuid,
  real,
  vector,
  index,
  uniqueIndex,
  pgEnum,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const TRAIT_DIM = 32;

export const aiRiskGradeEnum = pgEnum("ai_risk_grade", ["A", "B", "C", "D", "F"]);
export const demandTrendEnum = pgEnum("demand_trend", [
  "rapid_decline",
  "decline",
  "stable",
  "growth",
  "rapid_growth",
]);
export const roadmapPhaseEnum = pgEnum("roadmap_phase", ["now", "near", "mid", "long"]);
export const roadmapNodeKindEnum = pgEnum("roadmap_node_kind", [
  "course",
  "skill",
  "project",
  "internship",
  "credential",
  "milestone",
]);

export const users = pgTable(
  "users",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    email: text("email"),
    passwordHash: text("password_hash"),
    fullName: text("full_name"),
    age: integer("age"),
    gradeClass: text("grade_class"),
    avatarUrl: text("avatar_url"),
    region: text("region").default("US"),
    ageBracket: text("age_bracket").default("16-18"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => ({
    emailIdx: uniqueIndex("users_email_idx").on(t.email),
  })
);

export const userSkills = pgTable("user_skills", {
  id: serial("id").primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  skill: text("skill").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const userCertificates = pgTable("user_certificates", {
  id: serial("id").primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  name: text("name").notNull(),
  fileName: text("file_name"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const userTargetProfessions = pgTable("user_target_professions", {
  id: serial("id").primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  profession: text("profession").notNull(),
  occupationSlug: text("occupation_slug"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const profiles = pgTable(
  "profiles",
  {
    userId: uuid("user_id")
      .primaryKey()
      .references(() => users.id, { onDelete: "cascade" }),
    traitVector: vector("trait_vector", { dimensions: TRAIT_DIM }),
    traits: jsonb("traits").$type<Record<string, number>>(),
    narrative: text("narrative"),
    futureReadiness: integer("future_readiness").default(0),
    resilienceScore: integer("resilience_score").default(0),
    directionScore: integer("direction_score").default(0),
    skillScore: integer("skill_score").default(0),
    lastAssessedAt: timestamp("last_assessed_at"),
  },
  (t) => ({
    traitIdx: index("profiles_trait_idx").using("hnsw", t.traitVector.op("vector_cosine_ops")),
  })
);

export const assessmentSessions = pgTable("assessment_sessions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }),
  transcript: jsonb("transcript").$type<Array<{ role: "assistant" | "user"; content: string }>>(),
  extractedTraits: jsonb("extracted_traits").$type<Record<string, number>>(),
  startedAt: timestamp("started_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
});

export const occupations = pgTable(
  "occupations",
  {
    id: serial("id").primaryKey(),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    category: text("category").notNull(),
    summary: text("summary").notNull(),
    traitVector: vector("trait_vector", { dimensions: TRAIT_DIM }),
    aiRisk: integer("ai_risk").notNull(),
    aiRiskGrade: aiRiskGradeEnum("ai_risk_grade").notNull(),
    aiRiskRationale: text("ai_risk_rationale"),
    growthForecast: jsonb("growth_forecast").$type<{
      tenYearPct: number;
      confidenceLow: number;
      confidenceHigh: number;
    }>(),
    salaryP10: integer("salary_p10"),
    salaryP50: integer("salary_p50"),
    salaryP90: integer("salary_p90"),
    demandTrend: demandTrendEnum("demand_trend"),
    requiredEducation: text("required_education"),
    keySkills: jsonb("key_skills").$type<string[]>(),
    tasks: jsonb("tasks").$type<Array<{ task: string; automation: number }>>(),
    adjacentOccupations: jsonb("adjacent_occupations").$type<string[]>(),
    pathways: jsonb("pathways").$type<
      Array<{ phase: "now" | "near" | "mid" | "long"; title: string; detail: string; kind: string }>
    >(),
  },
  (t) => ({
    slugUnique: uniqueIndex("occupations_slug_idx").on(t.slug),
    traitIdx: index("occupations_trait_idx").using("hnsw", t.traitVector.op("vector_cosine_ops")),
  })
);

export const matches = pgTable(
  "matches",
  {
    id: serial("id").primaryKey(),
    userId: uuid("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    occupationId: integer("occupation_id")
      .references(() => occupations.id, { onDelete: "cascade" })
      .notNull(),
    fitScore: real("fit_score").notNull(),
    growthScore: real("growth_score").notNull(),
    resilienceScore: real("resilience_score").notNull(),
    composite: real("composite").notNull(),
    rationale: jsonb("rationale").$type<{ topFactors: Array<{ trait: string; weight: number }> }>(),
    computedAt: timestamp("computed_at").defaultNow().notNull(),
  },
  (t) => ({
    userOccIdx: uniqueIndex("matches_user_occ_idx").on(t.userId, t.occupationId),
  })
);

export const roadmaps = pgTable("roadmaps", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  targetOccupationId: integer("target_occupation_id").references(() => occupations.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const universityTypeEnum = pgEnum("university_type", [
  "public",
  "private",
  "public_research",
  "private_research",
  "technical",
  "specialized",
]);

export const campusTypeEnum = pgEnum("campus_type", ["urban", "suburban", "rural", "distributed"]);

export const universities = pgTable(
  "universities",
  {
    id: serial("id").primaryKey(),
    slug: text("slug").notNull(),
    name: text("name").notNull(),
    shortName: text("short_name"),
    country: text("country").notNull(),
    countryCode: text("country_code").notNull(), // ISO 3166-1 alpha-2
    region: text("region").notNull(), // NA, EU, MENA, CIS, EastAsia, SEAsia, etc.
    city: text("city").notNull(),
    founded: integer("founded"),
    type: universityTypeEnum("type").notNull(),
    campusType: campusTypeEnum("campus_type"),
    studentBody: integer("student_body"),
    internationalPct: integer("international_pct"), // 0-100
    acceptanceRate: integer("acceptance_rate"), // 0-100
    tuitionDomestic: integer("tuition_domestic"), // USD/yr
    tuitionInternational: integer("tuition_international"), // USD/yr
    livingCost: integer("living_cost"), // USD/yr
    scholarshipsAvailable: integer("scholarships_available").default(0), // boolean as 0/1
    scholarshipNote: text("scholarship_note"),
    globalRank: integer("global_rank"),
    employmentRate6mo: integer("employment_rate_6mo"), // 0-100
    medianStartingSalary: integer("median_starting_salary"), // USD
    futureReadinessScore: integer("future_readiness_score"), // 0-100
    aiProgramsStrength: integer("ai_programs_strength"), // 0-100
    description: text("description"),
    languages: jsonb("languages").$type<string[]>(),
    industryPartnerships: jsonb("industry_partnerships").$type<string[]>(),
    careerFit: jsonb("career_fit").$type<
      Array<{
        occupationSlug: string;
        score: number;
        programName: string;
        rationale: string;
      }>
    >(),
    programs: jsonb("programs").$type<
      Array<{ name: string; level: "bachelor" | "master" | "phd" | "certificate"; durationYears: number }>
    >(),
    notableAlumni: jsonb("notable_alumni").$type<Array<{ name: string; note: string }>>(),
    accentColor: text("accent_color"), // hex e.g. #7c5cff
  },
  (t) => ({
    slugUnique: uniqueIndex("universities_slug_idx").on(t.slug),
  })
);

export const pathwayTypeEnum = pgEnum("pathway_type", [
  "bootcamp",
  "certification",
  "online_program",
  "vocational",
  "apprenticeship",
  "community_college",
]);

export const educationPathways = pgTable(
  "education_pathways",
  {
    id: serial("id").primaryKey(),
    slug: text("slug").notNull(),
    name: text("name").notNull(),
    provider: text("provider").notNull(),
    type: pathwayTypeEnum("type").notNull(),
    region: text("region"),
    country: text("country"),
    durationWeeks: integer("duration_weeks"),
    cost: integer("cost"), // USD; 0 = free
    isOnline: integer("is_online").default(0),
    targetOccupations: jsonb("target_occupations").$type<string[]>(),
    outcomeRate: integer("outcome_rate"), // 0-100
    medianOutcomeSalary: integer("median_outcome_salary"),
    description: text("description"),
    accentColor: text("accent_color"),
  },
  (t) => ({
    slugUnique: uniqueIndex("education_pathways_slug_idx").on(t.slug),
  })
);

export type University = typeof universities.$inferSelect;
export type EducationPathway = typeof educationPathways.$inferSelect;

export const roadmapNodes = pgTable("roadmap_nodes", {
  id: serial("id").primaryKey(),
  roadmapId: uuid("roadmap_id")
    .references(() => roadmaps.id, { onDelete: "cascade" })
    .notNull(),
  phase: roadmapPhaseEnum("phase").notNull(),
  orderIdx: integer("order_idx").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  kind: roadmapNodeKindEnum("kind").notNull(),
  durationMonths: integer("duration_months"),
  costEstimate: integer("cost_estimate"),
  status: text("status").default("pending"),
});

export type User = typeof users.$inferSelect;
export type Profile = typeof profiles.$inferSelect;
export type Occupation = typeof occupations.$inferSelect;
export type Match = typeof matches.$inferSelect;
export type Roadmap = typeof roadmaps.$inferSelect;
export type RoadmapNode = typeof roadmapNodes.$inferSelect;
