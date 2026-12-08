# Task: convert-teach-codex-skill

**Status:** done
**Created:** 2026-12-08
**ADR refs:** none

## Goal

Convert `tmp/teach` into a validated Codex skill and install it in the user's Codex skills directory.

## Background

The source contains a teaching workflow, three linked document formats, and Codex UI metadata, but still uses Claude-specific frontmatter and slash-command syntax.

## Acceptance Criteria

- [x] The source uses supported Codex frontmatter and `$teach` invocation syntax.
- [x] Teaching instructions, linked formats, and the existing explicit-only invocation policy are preserved.
- [x] The bundled skill validator passes and local supporting links resolve.
- [x] The validated skill is installed at `C:/Users/Mohan/.codex/skills/teach`.

## Dependencies

- **Tasks:** none
- **Memory files:** `memory/_index.md`, `memory/project.md`
- **Docs:** `tmp/teach/SKILL.md`; system skill-creator instructions

## AI Impact

None to the Nexus AI application: this changes a local Codex teaching skill, not application prompts, tools, models, retrieval, or memory.

## Files Expected to Change

- `tmp/teach/SKILL.md`
- `C:/Users/Mohan/.codex/skills/teach/` (installed copy)
- This task, its scratch file, and `CHANGELOG.md`

## Notes

`tmp/` is gitignored. Preserve the source's existing `agents/openai.yaml` policy. No application tests or evals are needed for skill metadata and instruction changes. No project domain knowledge changes require memory updates.

Validation: `quick_validate.py tmp/teach` passed using `uv` with isolated PyYAML. All three supporting Markdown links resolve. All five installed files match the validated source by SHA-256. The existing UI metadata and `allow_implicit_invocation: false` are unchanged.

## Scratch File

See `tasks/done/convert-teach-codex-skill.scratch.md`.
