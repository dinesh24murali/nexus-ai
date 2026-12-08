# Scratch: convert-teach-codex-skill

## Plan

1. Inspect source instructions, linked formats, existing UI policy, and skill-creator guidance.
2. Replace unsupported frontmatter and slash invocation syntax while preserving the teaching workflow and explicit-only policy.
3. Run the bundled skill validator and check supporting links and UI metadata.
4. Install the validated folder in the default user Codex skills directory, then verify the installed copy.
5. Update the changelog and archive the task and scratch files.

## Files to change

- `tmp/teach/SKILL.md`
- `C:/Users/Mohan/.codex/skills/teach/` (copy all five skill files)
- `tasks/active/convert-teach-codex-skill.md` and this scratch file, later archived in `tasks/done/`
- `CHANGELOG.md`

## Uncertainties

- Whether the local Python environment has PyYAML for the bundled validator.
- The destination does not currently exist. Installation outside the workspace requires a sandbox escalation for this authorized action.

## Skipped work

- Rewriting the pedagogy or reorganizing the three short format references: unnecessary for conversion.
- Application tests, frontend verification, and LLM evals: no application behavior changes.
- Project memory updates and ADRs: no domain facts or application architecture change.

## Risks

- Dropping explicit-only invocation would change the source skill's policy; preserve `allow_implicit_invocation: false`.
- Skill file links must remain relative to the installed folder; teaching output paths remain relative to the teaching workspace.
