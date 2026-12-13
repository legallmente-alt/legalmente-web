/**
 * Evidence intake for new author phrases, concepts, myths and procedural content.
 * This gate is provider-neutral: it prepares a brief, never generates or publishes.
 * Live Drive evidence stays in the caller's private workspace.
 */
export type Attribution = "LITERAL" | "INSPIRED" | "ORIGINAL" | "ATTRIBUTED_UNCONFIRMED" | "DOUBTFUL";
export type Intake = {
  id: string;
  family: "AUTHOR_PHRASE" | "CONCEPT" | "MYTH" | "PROCESS";
  topic: string;
  learning: string;
  headline: string;
  attribution: Attribution;
  author?: string;
  credit?: string;
  source: { reference: string; locator: string; kind: "PRIMARY" | "ACADEMIC" | "DISCOVERY_ONLY"; verified: boolean; contextChecked: boolean; rightsChecked: boolean };
  legalReview: { reviewer: string; decision: "PASS" | "REWORK" | "PENDING"; scope: string; limit: string };
  novelty: { decision: "NEW" | "PARTIAL" | "BLOCKED" | "PENDING"; masterVersion: string; productionLedgerVersion: string; reviewer: string; comparedTopicAndMeaning: boolean; comparedRecentProduction: boolean; checkedAt: string };
  visual: { scene: string; action: string; consequence: string; technique: string; typography: string; brandSurface: string; officialLogoReference: string; logoVerifiedBy: string; format: "9:16" | "4:5"; originalSceneConfirmed: boolean };
};
const nonblank = (value: unknown): value is string => typeof value === "string" && value.trim().length > 0;
const fieldsPresent = (...values: unknown[]) => values.every(nonblank);
const textEquals = (a: unknown, b: unknown) => nonblank(a) && nonblank(b) && a.trim() === b.trim();
export function evaluateEditorialIntake(input: Intake, now = new Date().toISOString()) {
  const errors: string[] = [];
  if (!input || typeof input !== "object") return { status: "BLOCKED" as const, errors: ["Missing intake."], publicationAuthorized: false as const };
  const { source, novelty, legalReview, visual } = input;
  if (!fieldsPresent(input.id, input.topic, input.learning, input.headline)) errors.push("ID, topic, learning and exact headline required.");
  if (!["AUTHOR_PHRASE", "CONCEPT", "MYTH", "PROCESS"].includes(input.family)) errors.push("Unknown editorial family.");
  if (!source || !fieldsPresent(source.reference, source.locator) || !["PRIMARY", "ACADEMIC"].includes(source.kind) || source.verified !== true || source.contextChecked !== true || source.rightsChecked !== true) errors.push("Verify source, locator, context/translation and usage rights; discovery posts alone are insufficient.");
  if (!legalReview || legalReview.decision !== "PASS" || !fieldsPresent(legalReview.reviewer, legalReview.scope, legalReview.limit)) errors.push("Independent legal/editorial review, scope and limit required.");
  const age = Date.parse(now) - Date.parse(novelty?.checkedAt ?? "");
  if (!novelty || novelty.decision !== "NEW" || !fieldsPresent(novelty.masterVersion, novelty.productionLedgerVersion, novelty.reviewer) || novelty.comparedTopicAndMeaning !== true || novelty.comparedRecentProduction !== true || !Number.isFinite(age) || age < 0 || age > 86400000) errors.push("Fresh joint review of master history and recent production ledger required; partial, blocked or pending is not NEW.");
  if (["DOUBTFUL", "ATTRIBUTED_UNCONFIRMED"].includes(input.attribution)) errors.push("Unconfirmed or doubtful attribution cannot enter new production.");
  if (input.family === "AUTHOR_PHRASE") {
    if (!nonblank(input.author) || !["LITERAL", "INSPIRED"].includes(input.attribution)) errors.push("Author phrase requires verified literal or sourced inspired attribution.");
    if (input.attribution === "LITERAL" && !textEquals(input.credit, input.author)) errors.push("Literal credit must identify the verified speaker/author.");
    if (input.attribution === "INSPIRED" && (!textEquals(input.credit, "Idea inspirada en " + input.author) || /[«»“”"]/.test(input.headline ?? ""))) errors.push("Inspired text requires explicit inspired credit and no quotation marks.");
  } else if (input.attribution !== "ORIGINAL" || nonblank(input.credit) || nonblank(input.author)) {
    errors.push("Original concept, myth or process must not invent an author credit.");
  }
  if (!visual || !fieldsPresent(visual.scene, visual.action, visual.consequence, visual.technique, visual.typography, visual.brandSurface, visual.officialLogoReference, visual.logoVerifiedBy) || !["9:16", "4:5"].includes(visual.format) || visual.originalSceneConfirmed !== true) errors.push("Original legally meaningful single scene, typography, brand surface, verified official logo reference and explicit format required.");
  if (errors.length) return { status: "BLOCKED" as const, errors, publicationAuthorized: false as const };
  const headline = input.headline.trim();
  const credit = input.credit?.trim() ?? "";
  return {
    status: "BRIEF_READY_FOR_CONTROLLED_TEST" as const, errors,
    publicationAuthorized: false as const,
    brief: {
      id: input.id, family: input.family, topic: input.topic,
      textExact: credit ? headline + "\n" + credit : headline + "\n" + input.learning.trim(),
      referenceAssets: [visual.officialLogoReference],
      width: 1080, height: visual.format === "9:16" ? 1920 : 1350,
      instructions: [
        "Use the exact headline as the dominant title, with the credit or useful legal explanation subordinate and nearby. No generic matter/route title.",
        "One original scene: " + visual.scene + ". Action: " + visual.action + ". Consequence: " + visual.consequence + ".",
        "Technique: " + visual.technique + ". Typography: " + visual.typography + ". Optical centering, phone-readable contrast.",
        "Integrate LegalMente once into " + visual.brandSurface + "; attach the verified official logo reference, never invent a logo. No floating mark, collage or generic legal symbols.",
        "Format " + visual.format + "; protect the central 4:5 crop. Inspect actual image, exact copy/credit, branding, dimensions and crop before scaling.",
        "Record the actual prompt, generator/model, asset and QA in the private production ledger. No publication or approval is implied."
      ]
    },
  };
}
