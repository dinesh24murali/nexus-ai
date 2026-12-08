# Task: nexus-internals-learning

**Status:** done
**Created:** 2026-12-08
**ADR refs:** ADR-0002, ADR-0006, ADR-0007, ADR-0010 (teaching existing decisions)

## Goal

Create a teach workspace that helps Mohan trace and debug Nexus AI's streaming, human approval, routing, background jobs, and cost limits.

## Background

The user approved an eight-session learning plan for a comfortable web developer, with 20–30 minute sessions. The workspace is `learning/nexus-internals/`. Follow the explicitly requested teach skill at `C:/Users/Mohan/.codex/skills/teach/SKILL.md`.

## Acceptance Criteria

- [x] Save the agreed mission, eight-session roadmap, annotated resources, and teaching preferences.
- [x] Provide a usable course entry page and first short lesson with source links and feedback exercises.
- [x] Provide shared presentation/quiz assets and a printable architecture/glossary reference.
- [x] Preserve adaptive delivery: later lessons and references are created as the learner progresses; record only stated prior knowledge or demonstrated understanding.
- [x] Check local links, source symbols, HTML/JavaScript behavior, keyboard access, and print layout as tooling permits.
- [x] Update the changelog, preserve existing user changes, and archive the task and scratch file.

## Dependencies

- **Tasks:** none
- **Memory files:** `memory/_index.md`, relevant AI/API entries (consulted during planning)
- **Docs:** ADR-0002/0006/0007/0010 and existing source/tests; official MDN, LangGraph, PostgreSQL documentation

## AI Impact

None. Teaching documents and local lesson assets only; no application prompts, models, graph, retrieval, or runtime memory changes.

## Files Expected to Change

See the accompanying scratch file for the complete list.

## Notes

- The app uses a PostgreSQL job queue, not Celery. Intent dispatch remains in the API process.
- Repository price/config values are examples, not verified current provider prices.
- No paid model calls or application behavior changes are required.

## Scratch File

`tasks/done/nexus-internals-learning.scratch.md`

## Validation

- 102 local links resolved; all three HTML pages have unique IDs, valid local fragments, a main landmark, and a language declaration.
- 30/30 checks passed in headless Chrome using a temporary harness outside the repository: styles, desktop/mobile overflow, all nine answer feedback paths, unselected-submit focus/feedback, form resets, labels, print disclosure expansion/restoration, and a one-column layout at 390 CSS pixels.
- Desktop course home and true 390-pixel lesson screenshots visually reviewed. Architecture reference exported successfully to a two-page PDF in the temporary preview directory.
- Native form controls, associated labels, skip links, and focus styles are present. Screen-reader behavior and a full physical-keyboard navigation session were not manually tested.
- Source symbols checked against the implementation. `git diff --check` passed.
- App e2e and model evals were not run: no application code, APIs, model behavior, or dependencies changed. Lesson assets were exercised directly in the browser.
- No domain memory update or new ADR was needed; the learner's preferences and stated prior knowledge are stored in the teaching workspace.
