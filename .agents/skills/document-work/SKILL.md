---

name: document-work
description: Document completed session work and reconcile durable repository knowledge before handoff or clearing the chat. Use when asked to document the work done in a session or preserve its important decisions.
---

# Document Work

## Outcome

Preserve the reasoning needed to revisit the session's consequential decisions without repeating the investigation:
the constraints, alternatives, chosen approach, and evidence that explains the choice. Complete the writing
and the coverage review in one invocation; do not wait for a separate request to check for omissions.

The primary output is durable project knowledge. Follow local language and editorial
policy. Separate end-user guides, translations, and release notes remain separate tasks unless explicitly requested.

This skill is portable. Discover the current repository's instructions, documentation owners, language, naming, and
verification tools. Do not assume a stack, a `docs/` layout, a particular Git host, another checkout, or a global tool.

## Scope And Authority

- For an analysis-only request, report findings without edits. A request to document the session authorizes relevant
  local documentation edits and their checks; follow any narrower user constraints.
- Cover the requested session, including accepted work already committed. The current diff is evidence, not the full
  inventory. Do not treat the entire branch or Git history as session work without establishing that boundary.
- Preserve unrelated changes. Do not change implementation, create commits, publish, or edit another repository unless
  authorized. Do not rewrite general agent policy as an incidental documentation cleanup.
- Use available conversation context, summaries, affected files, and targeted history together. When important context
  is missing, identify the specific gap rather than reconstructing a decision or claiming exhaustive coverage.

## Workflow

### 1. Establish The Inventory

Read the repository instructions and relevant documentation policy and indexes. Reuse material already read in this
session. Inspect the current changes and the implemented state; use targeted history to recover relevant committed
work when needed.

Build a temporary coverage inventory of meaningful topics: implemented behavior and public contracts, accepted
decisions and their reasons, confirmed incident causes, consequential alternatives, decision-relevant evidence, and open
questions. For each topic, track its evidence, owning document, and disposition: update, create, already covered,
exclude, or unresolved. Keep this working inventory out of permanent documentation unless it is itself useful there.

Distinguish implemented decisions from proposals, superseded approaches, unverified explanations, and deferred work.
Route accepted decisions to permanent guidance and remaining work to the repository's tracking mechanism. Do not
present proposals or unresolved questions as accepted guidance.

### 2. Select Durable Knowledge

Before drafting each proposed addition, identify which decision, constraint, or rejected alternative would otherwise
need to be reconstructed from the conversation. If the passage only restates discoverable code, a standard procedure,
or successful completion, omit it. An empty useful delta is a valid result.

Retain information that passes this test, such as:

- the current behavior, constraints, ownership, and supported workflow;
- why the accepted decision fits those constraints;
- confirmed causes and prevention mechanisms for meaningful incidents;
- rejected alternatives when their tradeoffs prevent repeating a plausible mistake;
- experiments or source evidence that explain a choice, establish a cause, or bound a consequential claim.

Apply this admission test to every proposed test result: what did it establish, and which decision or limitation does
that finding explain? Keep only the evidence needed for that connection. Ordinary lint, typecheck, build, and package
success belongs in the completion report, not a permanent verification section. Preserve diagnostic experiments even
when they passed if the result distinguishes alternatives or explains a required safeguard.

- Exclude: "Typecheck, build, and package checks passed." This reports execution, without explaining a decision.
- Retain: "Source types passed while emitted declarations failed; generated declarations therefore need their own
  consumer check." The comparison explains why a source-only gate is insufficient.

Exclude routine investigation logs, fruitless searches, conversational admonitions, personal details, private consumer
identities, machine-specific paths, and transient dependency reviews that produced no adopted decision. Retain dates,
versions, timelines, or negative results only when they materially explain a decision, failure, compatibility boundary,
or reproducible evidence. Use portable repository-relative paths and neutral examples.

### 3. Update The Owning Documents

Map each retained topic to the existing documentation structure. Prefer the smallest existing owner. Create a focused
document for a distinct decision or incident when appending it would obscure the existing topic. Keep the structure
flat and navigable within local conventions; do not impose a new hierarchy or a universal template.

Give each fact one authoritative home. Link from other relevant surfaces instead of repeating its explanation. Write
compact, concrete prose with enough reasoning to guide future decisions; avoid both redundant narrative and unexplained
conclusions. Add navigation at the entrypoints readers actually use, following existing routing conventions.

Ground statements in the current implementation and available evidence. Inspect the primary sources used to justify
recommendations, including relevant discussion outcomes, later corrections, and linked fixes. Keep documented behavior,
local verification, and inference distinct. Preserve useful evidence without copying raw logs or claiming checks that
were not run. If a source cannot be inspected, qualify the claim and record a consequential uncertainty at handoff.

Edit the source of generated documentation, following local policy. Do not hand-edit generated output or create parallel
copies of the same contract. Update obsolete guidance wherever the affected concept is referenced, using targeted
searches for old names, commands, paths, assumptions, and prior workarounds.

### 4. Preserve Remaining Work

When the inventory contains meaningful remaining work, read the repository's backlog or issue-tracking contract and
only the related records. Follow its admission, authorization, format, and lifecycle rules; do not assume a `backlog/`
directory, invent a parallel tracker, or copy one project's rules into this skill.

- Capture agreed deferred work when local admission and authorization requirements are satisfied. Preserve enough
  context, evidence, intended outcome, and next action to resume without the chat.
- Update related existing records instead of creating duplicates. Remove or close completed records according to local
  policy, preserving useful conclusions in their permanent owner and retaining independently unresolved scope.
- Propose new agent-discovered concerns for approval when required. An observation, exploratory idea, or incidental
  discussion does not establish accepted work. Recording a task does not authorize executing it.

If a consequential item cannot be saved within the authorized scope, identify the exact item and the required decision
at handoff. Do not bury future work in permanent guidance or treat a final chat message as durable preservation.

### 5. Verify In Both Directions

Perform a separate review after writing:

- **Necessity and fit:** apply the admission test from step 2 to every added passage, including evidence sections.
  Would deleting it remove an explanation of a decision, constraint, cause, or necessary alternative, or only proof
  that work was performed? Remove the latter. Check the actual prose rather than treating valid links, accurate facts,
  or a completed checklist as evidence of editorial quality.
- **Work to docs:** revisit the session inventory. Every retained topic has an accurate, discoverable owner; every
  exclusion has a defensible reason; consequential remaining work has a resumable record or an explicit preservation
  gap.
- **Docs to reality:** compare changed guidance with the implementation, configuration, public API, and actual check
  results. Search related documents for contradictions and stale references. Confirm that the text distinguishes the
  current state from historical symptoms and proposed work.
- **Navigation and hygiene:** check local links and anchors, indexes, renamed/deleted paths, duplicated explanations,
  private identifiers, and unnecessary chronology across the affected documentation surface.

Use existing documentation checks or available tools for mechanical validation. Run only checks relevant to the edits;
do not rerun a broad implementation build solely because prose changed. Separate checks performed now from prior
verification evidence. If a mechanical check is unavailable, inspect the affected references directly and state the
limit. Correct findings and repeat the affected checks before handoff.

## Completion And Report

Finish when useful session results are covered, updated guidance matches the current state, affected navigation is
valid, obsolete contradictions are removed, and consequential remaining work is durably preserved. If missing context
or authorization prevents that result, complete the permitted work and report the specific preservation gap.

Report briefly:

- what knowledge was preserved and where;
- what consistency and navigation checks were performed;
- where remaining work is recorded, and any preservation gap or unresolved decision.

Keep ordinary command outcomes in this report; do not copy them into the permanent documents as a completion record.

When requested, propose a commit message for the actual changes using local conventions. Do not create a commit.

State that the chat can be cleared only when the coverage review found no remaining dependency on the available
conversation for important project knowledge, including consequential remaining work. A pending task does not prevent
clearing the chat if its context and next step are saved; an important item reported only in chat does. Bound the
conclusion to the reviewed session and disclose missing context. Do not promise perfect recall, universal correctness,
or completeness beyond what was inspected.
