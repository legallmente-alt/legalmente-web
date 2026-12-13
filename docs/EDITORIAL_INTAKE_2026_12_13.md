# Editorial intake: author phrases and topic review (2026-12-13)

This addition runs before production. It is intentionally a controlled-test brief, **not** proof of source verification, image generation, QA, human approval, Drive synchronization or publication.

- Keep discovery banks, current anti-repetition master, recent production ledger, evidence, author texts and image files private in Drive or ignored local working directories. Do not commit those records to this public repository.
- Compare topic, learning, legal relation, conclusion and recent generated/rejected assets; changing title, author, style or channel does not make the same learning new. A previously generated image is history even if not approved or uploaded. PARTIAL/BLOCKED/PENDING requires review or a linked correction, never a fabricated NEW.
- For literal quotations, verify the work, speaker, exact passage, translation/context and rights. For sourced inspired wording use an explicit credit and no quote marks. Reject doubtful/unconfirmed attribution. A discovery post or OCR cannot establish attribution.
- For concepts, myths and processes, require verified legal scope and limit. Use a concrete concept or conflict as the headline, not a generic matter or series label. When information won't fit, use a carousel.
- Ask an independent reviewer to object with evidence and alternatives; preserve original and revised records, do not invent consensus.
- For author-only images, do not force the historical matter/concept/answer layout. Start with the exact headline, subordinate verified credit, one meaningful scene, visual variety, central optical alignment, integrated LegalMente mark using a verified official logo reference and requested format. Verify the actual file and crop; do not scale past failed QA.
- Production is provider-neutral and stops at candidate brief. A human/authorized generator must produce the actual image; its recorded prompt, model, asset, dimensions, visual QA and final human approval stay separate.

## Execute

Save an intake matching `Intake` from `src/lib/production-runtime/editorial-intake.ts` to an ignored private path. Then:

```sh
npm run production:engine -- review-intake .production/candidate.json .production/brief.json
npm run test:production-runtime
```

The fresh review window is 24 hours; attestations identify the versions checked and the reviewer. The validator checks completeness and consistency, not the truth of evidence or semantic originality. Do not treat its acceptance as verified legal content. It returns a brief, not an automated provider request. The existing production-runtime contract is unchanged, and its full concept layout is not a substitute for this author-only brief. Publication authorization is always false.
