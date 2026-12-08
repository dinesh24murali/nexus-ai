# Teaching notes

## User preferences established on 2026-12-08

- Goal: explain and debug the five requested flows.
- Starting point: comfortable web developer (self-reported, not assessed).
- Pace: 20–30 minutes per session.
- Costs: cover token accounting, daily budgets, and document/research preflight checks.
- Destination: this workspace, not the repository root.

## Session delivery

- Start with `index.html`, then the first lesson. Session 1 combines the short lesson with its code-reading exercise and discussion.
- Start future sessions with two recall questions. Ask for an explanation before revealing an answer; adapt when a prerequisite is missing.
- Create the next numbered lesson after reviewing the learner's answers. Keep each lesson tightly scoped and link the shared stylesheet, relevant reference, and primary source.
- Multiple-choice answers must have equal word counts, similar lengths, and varied correct-answer positions. Feedback explains the mechanism, not just a score.
- Use the glossary consistently: conversation, run, graph checkpoint, SSE connection, async task, background job.
- Record understanding only when demonstrated. The initial learning record records prior experience, not mastery of Nexus internals.
- Browser exercises do not save responses. The learner can copy answers into the conversation for review; do not infer completion from opening a page.

## Source discipline

- Source links are relative to the repo. Browsers may display or download `.py`/`.ts` files; in that case use the printed path and search for the named symbol in the IDE.
- Function names are navigation anchors; avoid relying on line numbers that change.
- Official LangGraph docs may show newer streaming interfaces. Nexus currently consumes `graph.astream(..., stream_mode=["messages", "custom"])` as `(mode, payload)` pairs. Do not replace that explanation with a newer example silently.
- Some historical memory entries describe pipelines before later tasks added them. Check the current builder and implementation.
- Distinguish app run admission from pipeline preflight estimates. Neither is a reservation of funds.
- Future practical sessions should inspect the relevant folder's AGENTS.md before running tests. Integration tests need the isolated test database configuration; do not point them at a user's working database.

## Next teaching action

Review the first lesson's three predictions and the learner's process map. If they can distinguish the API task, connection, and worker job, proceed to session 2. Otherwise give one smaller process-boundary exercise before adding SSE parsing detail.

## Community preference

Not established. Communities are optional resources, not homework or a prerequisite.
