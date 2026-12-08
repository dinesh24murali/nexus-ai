# Scratch: Nexus internals learning workspace

## Plan

1. Recheck the first lesson's execution path and the available local preview/validation tools.
2. Save the user's mission, approved curriculum, annotated sources, and learning preferences in the chosen workspace.
3. Create a course entry page, shared CSS and quiz behavior, first lesson (process boundaries), and architecture/glossary reference. Keep subsequent lessons adaptive.
4. Record the user's stated web development experience; do not claim the course has been learned.
5. Validate links, source references, quiz feedback, accessibility basics, and print styling. Open the entry page if possible.
6. Update the changelog without disturbing its existing edit and archive this task and scratch file.

## Files to change

Under `learning/nexus-internals/`:
- `MISSION.md`, `PLAN.md`, `RESOURCES.md`, `NOTES.md`
- `index.html`
- `assets/course.css`, `assets/practice.js`
- `lessons/0001-where-your-request-runs.html`
- `reference/architecture-and-glossary.html`
- `learning-records/0001-starting-point.md`

Repository bookkeeping:
- `CHANGELOG.md`
- This task and scratch file, ultimately under `tasks/done/`

## Uncertainties

- Whether an installed browser and automation package can validate local HTML; inspect before choosing a validation method.
- Documentation can drift from source: use current function bodies and tests for repo-specific behavior.

## What will be skipped and why

- Later lesson HTML and specialized reference sheets: deliberately delivered as the learner progresses, as agreed; the complete roadmap and source map are included now.
- Application changes, live model calls, full app e2e, and AI evals: this task does not change the app or AI behavior.
- Architecture ADR and domain-memory changes: no architectural decision or domain behavior changes. Teaching preferences belong in the teaching workspace.
- Study automations and community enrollment: not requested.

## Risks

- Confusing in-process async tasks with durable worker jobs; explicitly distinguish them.
- Confusing an SSE stream's lifetime with the run's lifetime; teach disconnect versus explicit cancellation.
- Treating exposure as mastery; only record the user's disclosed starting level until exercises supply evidence.
- Existing changelog modifications belong to earlier work; append a scoped entry only.

## Authorization

The user reviewed the plan and requested implementation. This scratch records its concrete implementation before code/assets are written; no additional approval is needed.

## Completion evidence

- Created all listed learning artifacts. Subsequent lessons remain adaptive, as planned; they are not unfinished setup work.
- Verified 102 local links and 30 browser assertions. Checked source symbols and page structure; reviewed desktop/mobile screenshots; generated the two-page reference PDF.
- Initial sandboxed Chrome failed to initialize its GPU process; sandboxed Edge stalled with Windows access errors. Stopped the task-created Edge process. The approved headless Chrome retry outside the sandbox used fresh temporary profiles and succeeded.
- Browser profiles, screenshots, PDF, and the verification harness were kept in the system temporary directory, not in the repository. No browser credentials or existing user profiles were used.
- Did not run application test/eval suites for this teaching-only change. No domain-memory changes or architecture decisions were introduced.
