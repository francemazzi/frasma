import { z } from "zod";

import {
  checkDiagnosticCompleteness,
  DiagnosticSummarySchema,
  type DiagnosticSummary,
} from "../chat/diagnostic";
import {
  getDiagnosticFramework,
  getFrasmaProfile,
  searchKnowledge,
} from "../knowledge";
import {
  DiagnosticFrameworkSchema,
  FrasmaProfileSchema,
  SearchResultSchema,
} from "../knowledge/types";
import { ProjectBriefToolSchema } from "../processAssessment";
import { SITE_URL } from "../seo";

export const localeToolField = z
  .enum(["it", "en"])
  .optional()
  .describe("Response language: it or en. Defaults to it.");

export const getFrasmaProfileInputShape = {
  locale: localeToolField,
};

export const searchFrasmaKnowledgeInputShape = {
  query: z
    .string()
    .min(1)
    .max(500)
    .describe(
      "Search query for verified Frasma knowledge, e.g. DDT ERP or HACCP procedures.",
    ),
  locale: localeToolField,
  // Not startsWith(): zod >= 4.6 would add the non-standard
  // "format": "starts_with" to the published JSON Schema.
  pagePath: z
    .string()
    .regex(/^\/.*/)
    .optional()
    .describe("Optional canonical site path to scope results, e.g. /servizi/ddt-erp."),
};

export const getDiagnosticFrameworkInputShape = {
  locale: localeToolField,
};

const discoveryOutputSchema = z.object({
  forAgents: z.string(),
  llmsTxt: z.string(),
  mcp: z.string(),
  apiCatalog: z.string(),
  openapi: z.string(),
  agentSkills: z.string(),
  status: z.string(),
  chat: z.string(),
});

export const getFrasmaProfileOutputShape = {
  ...FrasmaProfileSchema.shape,
  discovery: discoveryOutputSchema,
};

export const searchFrasmaKnowledgeOutputShape = {
  results: z
    .array(SearchResultSchema)
    .describe("Ranked knowledge matches for the query."),
};

export const getDiagnosticFrameworkOutputShape = DiagnosticFrameworkSchema.shape;

const handoffOutputSchema = z.object({
  chatUrl: z.string(),
  emailEndpoint: z.string(),
  instructions: z.string(),
});

export const prepareDiagnosticSummaryOutputShape = {
  ok: z.literal(true),
  summary: DiagnosticSummarySchema,
  completeness: z.object({
    missingFields: z.array(z.string()),
    score: z.number(),
  }),
  handoff: handoffOutputSchema,
};

export const prepareProjectBriefOutputShape = {
  ok: z.literal(true),
  brief: ProjectBriefToolSchema,
  handoff: handoffOutputSchema,
};

export const LocaleInputSchema = z.object({
  locale: z.enum(["it", "en"]).default("it"),
});

export const SearchKnowledgeToolInputSchema = z.object({
  query: z.string().min(1).max(500),
  locale: z.enum(["it", "en"]).default("it"),
  pagePath: z.string().startsWith("/").optional(),
});

export type McpToolJsonResult = {
  content: Array<{ type: "text"; text: string }>;
  structuredContent?: Record<string, unknown>;
  isError?: boolean;
};

function asStructuredContent(payload: unknown): Record<string, unknown> {
  if (payload !== null && typeof payload === "object" && !Array.isArray(payload)) {
    return payload as Record<string, unknown>;
  }

  return { value: payload } as unknown as Record<string, unknown>;
}

function jsonResult(payload: unknown, isError = false): McpToolJsonResult {
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(payload, null, 2),
      },
    ],
    structuredContent: asStructuredContent(payload),
    ...(isError ? { isError: true } : {}),
  };
}

export function runGetFrasmaProfile(input: unknown): McpToolJsonResult {
  const parsed = LocaleInputSchema.safeParse(input ?? {});
  if (!parsed.success) {
    return jsonResult(
      { error: "Invalid input", details: parsed.error.flatten() },
      true,
    );
  }

  const profile = getFrasmaProfile(parsed.data.locale);
  return jsonResult({
    ...profile,
    discovery: {
      forAgents: `${SITE_URL}/for-agents`,
      llmsTxt: `${SITE_URL}/llms.txt`,
      mcp: `${SITE_URL}/api/mcp`,
      apiCatalog: `${SITE_URL}/.well-known/api-catalog`,
      openapi: `${SITE_URL}/openapi.json`,
      agentSkills: `${SITE_URL}/.well-known/agent-skills/index.json`,
      status: `${SITE_URL}/api/status`,
      chat: `${SITE_URL}/#contatti`,
    },
  });
}

export function runSearchFrasmaKnowledge(input: unknown): McpToolJsonResult {
  const parsed = SearchKnowledgeToolInputSchema.safeParse(input ?? {});
  if (!parsed.success) {
    return jsonResult(
      { error: "Invalid input", details: parsed.error.flatten() },
      true,
    );
  }

  return jsonResult({
    results: searchKnowledge({
      query: parsed.data.query,
      locale: parsed.data.locale,
      pagePath: parsed.data.pagePath,
    }),
  });
}

export function runGetDiagnosticFramework(input: unknown): McpToolJsonResult {
  const parsed = LocaleInputSchema.safeParse(input ?? {});
  if (!parsed.success) {
    return jsonResult(
      { error: "Invalid input", details: parsed.error.flatten() },
      true,
    );
  }

  return jsonResult(getDiagnosticFramework(parsed.data.locale));
}

export type DiagnosticHandoff = {
  ok: true;
  summary: DiagnosticSummary;
  completeness: ReturnType<typeof checkDiagnosticCompleteness>;
  handoff: {
    chatUrl: string;
    emailEndpoint: string;
    instructions: string;
  };
};

/**
 * Validates a diagnostic summary and returns a handoff payload.
 * Does not send email — human confirmation on the website is required.
 */
export function runPrepareDiagnosticSummary(input: unknown): McpToolJsonResult {
  const completeness = checkDiagnosticCompleteness(input);
  const parsed = DiagnosticSummarySchema.safeParse(input);

  if (!parsed.success) {
    return jsonResult(
      {
        ok: false,
        error: "Diagnostic summary is incomplete or invalid",
        completeness,
        details: parsed.error.flatten(),
        handoff: {
          chatUrl: `${SITE_URL}/#contatti`,
          emailEndpoint: `${SITE_URL}/api/request-process-assessment`,
          instructions:
            "Collect the missing fields with the user, then call this tool again. Map the diagnosis into a process brief and POST /api/request-process-assessment only after the user confirms on the website. This MCP tool never sends email.",
        },
      },
      true,
    );
  }

  const handoff: DiagnosticHandoff = {
    ok: true,
    summary: parsed.data,
    completeness,
    handoff: {
      chatUrl: `${SITE_URL}/#contatti`,
      emailEndpoint: `${SITE_URL}/api/request-process-assessment`,
      instructions:
        "Present the summary to the user for review, then map it to a process brief. Only after explicit human confirmation may POST /api/request-process-assessment be used. This MCP tool never sends email.",
    },
  };

  return jsonResult(handoff);
}

export function runPrepareProjectBrief(input: unknown): McpToolJsonResult {
  const parsed = ProjectBriefToolSchema.safeParse(input);
  if (!parsed.success) {
    return jsonResult(
      {
        ok: false,
        error: "Process brief is incomplete or invalid",
        details: parsed.error.flatten(),
        handoff: {
          chatUrl: `${SITE_URL}/#contatti`,
          emailEndpoint: `${SITE_URL}/api/request-process-assessment`,
          instructions:
            "Collect name, email, and a process description of at least 20 characters. Do not POST until the user confirms on the website. This MCP tool never sends email.",
        },
      },
      true,
    );
  }

  return jsonResult({
    ok: true,
    brief: parsed.data,
    handoff: {
      chatUrl: `${SITE_URL}/#contatti`,
      emailEndpoint: `${SITE_URL}/api/request-process-assessment`,
      instructions:
        "Present the process brief for review. Only after explicit human confirmation may POST /api/request-process-assessment be used. This MCP tool never sends email.",
    },
  });
}
