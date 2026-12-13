import assert from "node:assert/strict";
import test from "node:test";
import { evaluateEditorialIntake, type Intake } from "./editorial-intake";
const now = "2026-12-13T12:00:00Z";
function fixture(): Intake {
  return {
    id: "TEST-1", family: "AUTHOR_PHRASE", topic: "Test topic", learning: "Test learning", headline: "Example wording",
    attribution: "INSPIRED", author: "Example author", credit: "Idea inspirada en Example author",
    source: { reference: "Example primary work", locator: "Chapter 1", kind: "PRIMARY", verified: true, contextChecked: true, rightsChecked: true },
    legalReview: { reviewer: "Reviewer A", decision: "PASS", scope: "Doctrine, contextual", limit: "Not a universal rule" },
    novelty: { decision: "NEW", masterVersion: "master-v1", productionLedgerVersion: "ledger-v1", reviewer: "Reviewer B", comparedTopicAndMeaning: true, comparedRecentProduction: true, checkedAt: "2026-12-13T11:30:00Z" },
    visual: { scene: "A specific scene", action: "An observable action", consequence: "A legal consequence", technique: "Ink", typography: "Editorial serif", brandSurface: "Printed surface", officialLogoReference: "example-logo.png", logoVerifiedBy: "Brand reviewer", format: "9:16", originalSceneConfirmed: true }
  };
}
test("verified inspired brief has headline and explicit credit; never publishes", () => {
  const result = evaluateEditorialIntake(fixture(), now);
  assert.equal(result.status, "BRIEF_READY_FOR_CONTROLLED_TEST");
  assert.equal(result.brief?.textExact, "Example wording\nIdea inspirada en Example author");
  assert.equal(result.publicationAuthorized, false);
});
test("literal credit must match the verified speaker", () => {
  const i = fixture(); i.attribution = "LITERAL"; i.credit = "Wrong author";
  assert.equal(evaluateEditorialIntake(i, now).status, "BLOCKED");
  i.credit = i.author; assert.equal(evaluateEditorialIntake(i, now).status, "BRIEF_READY_FOR_CONTROLLED_TEST");
});
test("unverified and falsely quoted inspired material is blocked", () => {
  const i = fixture(); i.headline = "«Example wording»";
  assert.equal(evaluateEditorialIntake(i, now).status, "BLOCKED");
  i.headline = "Example wording"; i.attribution = "DOUBTFUL";
  assert.equal(evaluateEditorialIntake(i, now).status, "BLOCKED");
});
test("discovery-only source is blocked even if flagged verified", () => {
  const i = fixture(); i.source.kind = "DISCOVERY_ONLY";
  assert.equal(evaluateEditorialIntake(i, now).status, "BLOCKED");
});
test("pending ledger, partial novelty and stale/future review fail independently", () => {
  for (const patch of [{ comparedRecentProduction: false }, { decision: "PARTIAL" as const }, { checkedAt: "2026-12-11T12:00:00Z" }, { checkedAt: "2026-12-14T12:00:00Z" }]) {
    const i = fixture(); Object.assign(i.novelty, patch);
    assert.equal(evaluateEditorialIntake(i, now).status, "BLOCKED");
  }
});
test("concepts need no author and legal review must pass", () => {
  const i = fixture(); i.family = "PROCESS"; i.attribution = "ORIGINAL"; delete i.author; delete i.credit;
  assert.equal(evaluateEditorialIntake(i, now).status, "BRIEF_READY_FOR_CONTROLLED_TEST");
  i.legalReview.decision = "PENDING";
  assert.equal(evaluateEditorialIntake(i, now).status, "BLOCKED");
});
test("scene repetition or missing brand substrate blocks brief", () => {
  const i = fixture(); i.visual.originalSceneConfirmed = false;
  assert.equal(evaluateEditorialIntake(i, now).status, "BLOCKED");
  i.visual.originalSceneConfirmed = true; i.visual.officialLogoReference = "";
  assert.equal(evaluateEditorialIntake(i, now).status, "BLOCKED");
});
